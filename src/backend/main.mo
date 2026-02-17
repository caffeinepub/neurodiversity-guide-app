import List "mo:core/List";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";
import Storage "blob-storage/Storage";

actor {
  type LifeStage = {
    #earlyChildhood;
    #schooling;
    #higherEducation;
    #assessments;
    #careerPreparation;
    #workplaceInclusion;
    #communityResources;
  };

  type UserRole = {
    #parent;
    #student;
    #educator;
    #employer;
  };

  public type UserProfile = {
    role : UserRole;
    currentStage : LifeStage;
    completedChecklists : [Text];
    toolProgress : [Text];
    documents : [Text];
  };

  module UserProfile {
    public func compare(tool1 : UserProfile, tool2 : UserProfile) : Order.Order {
      switch (tool1.currentStage, tool2.currentStage) {
        case (stage1, stage2) {
          switch (stage1, stage2) {
            case (#earlyChildhood, #earlyChildhood) { #equal };
            case (#schooling, #schooling) { #equal };
            case (#higherEducation, #higherEducation) { #equal };
            case (#assessments, #assessments) { #equal };
            case (#careerPreparation, #careerPreparation) { #equal };
            case (#workplaceInclusion, #workplaceInclusion) { #equal };
            case (#communityResources, #communityResources) { #equal };
            case (_, _) { #less };
          };
        };
      };
    };
  };

  type CommunityResource = {
    id : Text;
    title : Text;
    description : Text;
    file : Storage.ExternalBlob;
  };

  module CommunityResource {
    public func compare(tool1 : CommunityResource, tool2 : CommunityResource) : Order.Order {
      Text.compare(tool1.id, tool2.id);
    };
  };

  type ForumPost = {
    id : Nat;
    author : Principal;
    content : Text;
    timestamp : Int;
  };

  type ForumPostList = {
    post : ForumPost;
    comments : [(Principal, Text, Int)];
  };

  module ForumPostList {
    public func compare(tool1 : ForumPostList, tool2 : ForumPostList) : Order.Order {
      Text.compare(tool1.post.id.toText(), tool2.post.id.toText());
    };
  };

  public type GuidedTool = {
    id : Text;
    title : Text;
    description : Text;
    steps : [Text];
    completed : Bool;
  };

  module GuidedTool {
    public func compare(tool1 : GuidedTool, tool2 : GuidedTool) : Order.Order {
      Text.compare(tool1.id, tool2.id);
    };
  };

  public type ChecklistItem = {
    id : Text;
    description : Text;
    completed : Bool;
  };

  module ChecklistItem {
    public func compare(tool1 : ChecklistItem, tool2 : ChecklistItem) : Order.Order {
      Text.compare(tool1.id, tool2.id);
    };
  };

  public type ProgressTrackerData = {
    completedMilestones : [Text];
    completedChecklists : [Text];
    toolProgress : [Text];
  };

  let profiles = Map.empty<Principal, UserProfile>();
  var forumPostCounter = 0;
  let communityResources = List.empty<CommunityResource>();
  let forumPosts = List.empty<ForumPostList>();

  let userGuidedTools = Map.empty<Principal, List.List<GuidedTool>>();
  let userChecklistItems = Map.empty<Principal, List.List<ChecklistItem>>();

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  include MixinStorage();

  public shared ({ caller }) func ensureAccess() : async () {
    // Check if caller is authenticated (not anonymous)
    if (caller.isAnonymous()) {
      Runtime.trap("Unauthorized: Anonymous users cannot access this service");
    };
    
    // Automatically grant user role to authenticated callers (idempotent)
    // Only assign if they don't already have user or admin permission
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      AccessControl.assignRole(accessControlState, caller, caller, #user);
    };
  };

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can fetch profiles");
    };
    profiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    profiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    profiles.add(caller, profile);
  };

  public query ({ caller }) func getAllCommunityResources() : async [CommunityResource] {
    communityResources.toArray().sort();
  };

  public shared ({ caller }) func addCommunityResource(resourceDetails : CommunityResource) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can add community resources");
    };
    let resourcesArray = communityResources.toArray();
    let resourceExists = resourcesArray.find(
      func(resource) {
        resource.id == resourceDetails.id;
      }
    );
    switch (resourceExists) {
      case (?_) { Runtime.trap("Resource with this ID already exists") };
      case (null) {
        communityResources.add(resourceDetails);
      };
    };
  };

  public shared ({ caller }) func createForumPost(content : Text) : async ForumPost {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create forum posts");
    };
    let newPost = {
      id = forumPostCounter;
      author = caller;
      content;
      timestamp = Time.now();
    };
    let postListEntry = { post = newPost; comments = [] };
    forumPosts.add(postListEntry);
    forumPostCounter += 1;
    newPost;
  };

  public shared ({ caller }) func addCommentToPost(postId : Nat, comment : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add comments");
    };
    let index = forumPosts.toArray().findIndex(func(p) { p.post.id == postId });

    switch (index) {
      case (?i) {
        let size = forumPosts.size();
        if (i < size) {
          let data = forumPosts.toArray();
          let mutableArray = data.toVarArray<ForumPostList>();
          let post = data[i];
          let before = mutableArray.sliceToArray(0, i);
          let after = mutableArray.sliceToArray(i + 1, size);
          forumPosts.clear();
          forumPosts.addAll(before.values());
          let updatedComments = post.comments.concat([(caller, comment, Time.now())]);
          let updatedPost = {
            post = post.post;
            comments = updatedComments;
          };
          forumPosts.add(updatedPost);
          forumPosts.addAll(after.values());
        };
      };
      case (null) { Runtime.trap("Post not found") };
    };
  };

  public query ({ caller }) func getAllForumPosts() : async [ForumPostList] {
    forumPosts.toArray().sort();
  };

  public shared ({ caller }) func markChecklistItemCompleted(itemId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark checklist items completed");
    };

    let userItems = switch (userChecklistItems.get(caller)) {
      case (?items) { items };
      case (null) { List.empty<ChecklistItem>() };
    };

    let itemsArray = userItems.toArray();
    let itemExists = itemsArray.find(func(item) { item.id == itemId });
    switch (itemExists) {
      case (null) { Runtime.trap("Checklist item not found") };
      case (?item) {
        let updatedItems = itemsArray.map(
          func(item) {
            if (item.id == itemId) {
              { id = item.id; description = item.description; completed = true };
            } else {
              item;
            };
          }
        );
        let newList = List.empty<ChecklistItem>();
        newList.addAll(updatedItems.values());
        userChecklistItems.add(caller, newList);
      };
    };
  };

  public shared ({ caller }) func markToolCompleted(toolId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can mark tools completed");
    };

    let userTools = switch (userGuidedTools.get(caller)) {
      case (?tools) { tools };
      case (null) { List.empty<GuidedTool>() };
    };

    let toolsArray = userTools.toArray();
    let toolExists = toolsArray.find(func(tool) { tool.id == toolId });
    switch (toolExists) {
      case (null) { Runtime.trap("Tool not found") };
      case (?tool) {
        let updatedTools = toolsArray.map(
          func(tool) {
            if (tool.id == toolId) {
              {
                id = tool.id;
                title = tool.title;
                description = tool.description;
                steps = tool.steps;
                completed = true;
              };
            } else {
              tool;
            };
          }
        );
        let newList = List.empty<GuidedTool>();
        newList.addAll(updatedTools.values());
        userGuidedTools.add(caller, newList);
      };
    };
  };

  public query ({ caller }) func getProgressTrackerData() : async ProgressTrackerData {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view progress data");
    };

    let userItems = switch (userChecklistItems.get(caller)) {
      case (?items) { items };
      case (null) { List.empty<ChecklistItem>() };
    };

    let userTools = switch (userGuidedTools.get(caller)) {
      case (?tools) { tools };
      case (null) { List.empty<GuidedTool>() };
    };

    let completedMilestones = userItems.filter(func(item) { item.completed }).map(func(item) { item.id }).toArray();
    let completedChecklists = userItems.filter(func(item) { item.completed }).map(func(item) { item.id }).toArray();
    let toolProgress = userTools.filter(func(tool) { tool.completed }).map(func(tool) { tool.id }).toArray();

    {
      completedMilestones;
      completedChecklists;
      toolProgress;
    };
  };

  public query ({ caller }) func getMyChecklistItems() : async [ChecklistItem] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view checklist items");
    };

    let userItems = switch (userChecklistItems.get(caller)) {
      case (?items) { items.toArray().sort() };
      case (null) { [] };
    };
    userItems;
  };

  public query ({ caller }) func getMyGuidedTools() : async [GuidedTool] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can view guided tools");
    };

    let userTools = switch (userGuidedTools.get(caller)) {
      case (?tools) { tools.toArray().sort() };
      case (null) { [] };
    };
    userTools;
  };

  public shared ({ caller }) func addChecklistItem(item : ChecklistItem) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add checklist items");
    };

    let userItems = switch (userChecklistItems.get(caller)) {
      case (?items) { items };
      case (null) { List.empty<ChecklistItem>() };
    };

    userItems.add(item);
    userChecklistItems.add(caller, userItems);
  };

  public shared ({ caller }) func addGuidedTool(tool : GuidedTool) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can add guided tools");
    };

    let userTools = switch (userGuidedTools.get(caller)) {
      case (?tools) { tools };
      case (null) { List.empty<GuidedTool>() };
    };

    userTools.add(tool);
    userGuidedTools.add(caller, userTools);
  };
};
