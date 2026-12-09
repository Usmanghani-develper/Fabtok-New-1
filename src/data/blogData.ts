export type {
  BlogCluster,
  BlogFaqItem,
  BlogPost,
  BlogSection,
  BlogSummary,
} from './blogTypes';
export { BLOG_SUMMARIES } from './blogSummaries';

import type { BlogPost } from './blogTypes';
import { CLUSTER_1_POSTS } from './blogArticles/cluster1';
import { CLUSTER_2_POSTS } from './blogArticles/cluster2';
import { CLUSTER_3_POSTS } from './blogArticles/cluster3';
import { CLUSTER_4_POSTS } from './blogArticles/cluster4';

export const BLOG_POSTS: BlogPost[] = [
  ...CLUSTER_1_POSTS,
  ...CLUSTER_2_POSTS,
  ...CLUSTER_3_POSTS,
  ...CLUSTER_4_POSTS,
];
