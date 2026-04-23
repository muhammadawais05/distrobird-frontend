import GhostContentAPI from "@tryghost/content-api";

import CREDS from "../../config/creds";

export const revalidateAfter = 900;

// Create API instance with site credentials
const api = new GhostContentAPI({
  version: "v5.0",
  url: CREDS[process.env.NEXT_PUBLIC_STAGE].ghost.url,
  key: CREDS[process.env.NEXT_PUBLIC_STAGE].ghost.key
});

export async function getPosts(params) {
  return new Promise((resolve) => {
    api.posts
      .browse(params)
      .then((res) => resolve(res))
      .catch((_err) => {
        // TODO notify exception service
        resolve([]);
      });
  });
}

export async function getLastThreeFeaturedPosts() {
  return getPosts({
    limit: "3",
    filter: "featured:true",
    order: "published_at DESC"
  });
}

export async function showPost(params) {
  return new Promise((resolve) => {
    api.posts
      .read(params)
      .then((res) => resolve(res))
      .catch((_err) => {
        // TODO notify exception service
        resolve(null);
      });
  });
}

export async function getAuthors(params) {
  return new Promise((resolve) => {
    api.authors
      .browse(params)
      .then((res) => resolve(res))
      .catch((_err) => {
        // TODO notify exception service
        resolve([]);
      });
  });
}

export async function showAuthor(params) {
  return new Promise((resolve) => {
    api.authors
      .read(params)
      .then((res) => resolve(res))
      .catch((_err) => {
        // TODO notify exception service
        resolve(null);
      });
  });
}

export async function getTags(params) {
  return new Promise((resolve) => {
    api.tags
      .browse(params)
      .then((res) => resolve(res))
      .catch((_err) => {
        // TODO notify exception service
        resolve([]);
      });
  });
}

export async function showTag(params) {
  return new Promise((resolve) => {
    api.tags
      .read(params)
      .then((res) => resolve(res))
      .catch((_err) => {
        // TODO notify exception service
        resolve(null);
      });
  });
}
