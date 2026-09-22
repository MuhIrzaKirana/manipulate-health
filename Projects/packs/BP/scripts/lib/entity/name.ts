export const apiEntityName = new (class apiEntityName {
  Format(entityType: string) {
    let shortType =
      entityType.split(":")[1].replaceAll("_", " ").trim().toUpperCase() ||
      entityType;

    return shortType;
  }
})();
