if (!process.env.PREVIEW_LIST_TOKEN) {
  console.error("PREVIEW_LIST_TOKEN is not set. The site team gives one out.");
  process.exit(1);
}
console.log("preview list ok");
