import type { Activity, BoardStatus, CommunityCategory, HubType, PostType, ResourceType, Visibility } from './types';

export const categoryLabel: Record<CommunityCategory, string> = {
  daily: 'Daily living', care: 'Care experiences', carers: 'Carers', 'school-work': 'School & work', art: 'Art & hobbies',
};
export const postTypeLabel: Record<PostType, string> = {
  experience: 'Share experience', ask: 'Ask community', need: 'Adaptation need', idea: 'Design idea',
};
export const postTypeHint: Record<PostType, string> = {
  experience: 'Something that works for you, or a moment from your life.',
  ask: 'A question for people with similar experience.',
  need: 'A daily-life problem you would like help solving.',
  idea: 'A design concept you want to develop with others.',
};
export const visibilityLabel: Record<Visibility, string> = {
  public: 'Everyone from the community', members: 'Signed-in members only', circle: 'Only friends',
};
export const activityLabel: Record<Activity, string> = {
  drawing: 'Art & hobbies', dressing: 'Daily living', eating: 'Daily living', school: 'Education', home: 'Care organisation', mobility: 'Daily living', play: 'Art & hobbies', daily: 'Daily living',
};
export const boardStatusLabel: Record<BoardStatus, string> = {
  open: 'Open', matching: 'Makers interested', 'in-project': 'In a project', paused: 'Paused: needs professional input',
};
export const resourceTypeLabel: Record<ResourceType, string> = {
  solution: 'Solutions', guide: 'Making guides', 'design-file': 'Open files', template: 'Tools & templates',
};
export const hubTypeLabel: Record<HubType, string> = {
  maker: 'Local makers', organisation: 'EB organisations', supplier: 'Material suppliers', professional: 'Professional support',
};

export const resourceKicker: Record<ResourceType, string> = {
  solution: 'Solution / adaptation package', guide: 'Making guide / accessible formats', 'design-file': 'Open files / design source', template: 'Tool / editable template',
};
export const toolkitNo = (id: string) => `Toolkit ${id.replace(/\D/g, '').padStart(3, '0')}`;
