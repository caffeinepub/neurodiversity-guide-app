import { UserRole, LifeStage } from '../../backend';

const ROLE_SPRITE_PATH = '/assets/generated/role-icons-sprite.dim_1024x256.png';
const STAGE_SPRITE_PATH = '/assets/generated/stage-icons-sprite.dim_1792x256.png';

const ROLE_ICON_SIZE = 256;
const STAGE_ICON_SIZE = 256;

export function getRoleIcon(role: UserRole): string {
  const roleIndex = {
    [UserRole.parent]: 0,
    [UserRole.student]: 1,
    [UserRole.educator]: 2,
    [UserRole.employer]: 3,
  };
  
  const index = roleIndex[role] ?? 0;
  return `${ROLE_SPRITE_PATH}#svgView(viewBox(${index * ROLE_ICON_SIZE},0,${ROLE_ICON_SIZE},${ROLE_ICON_SIZE}))`;
}

export function getStageIcon(stage: LifeStage): string {
  const stageIndex = {
    [LifeStage.earlyChildhood]: 0,
    [LifeStage.schooling]: 1,
    [LifeStage.higherEducation]: 2,
    [LifeStage.assessments]: 3,
    [LifeStage.careerPreparation]: 4,
    [LifeStage.workplaceInclusion]: 5,
    [LifeStage.communityResources]: 6,
  };
  
  const index = stageIndex[stage] ?? 0;
  return `${STAGE_SPRITE_PATH}#svgView(viewBox(${index * STAGE_ICON_SIZE},0,${STAGE_ICON_SIZE},${STAGE_ICON_SIZE}))`;
}

export function getStageName(stage: LifeStage): string {
  const names = {
    [LifeStage.earlyChildhood]: 'Early Childhood',
    [LifeStage.schooling]: 'Schooling',
    [LifeStage.higherEducation]: 'Higher Education',
    [LifeStage.assessments]: 'Assessments & Documentation',
    [LifeStage.careerPreparation]: 'Career Preparation',
    [LifeStage.workplaceInclusion]: 'Workplace Inclusion',
    [LifeStage.communityResources]: 'Community Resources',
  };
  
  return names[stage] ?? 'Unknown Stage';
}
