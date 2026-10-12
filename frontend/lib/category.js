export function toTree(categories = []) {
  const byParent = new Map();
  for (const category of categories) {
    const parentId = category.parent_id ?? null;
    if (!byParent.has(parentId)) byParent.set(parentId, []);
    byParent.get(parentId).push(category);
  }
  const sort = (items) => items.sort((a, b) => (a.order ?? a.sort_order ?? 0) - (b.order ?? b.sort_order ?? 0) || a.id - b.id);
  return sort(byParent.get(null) ?? []).flatMap((parent) => [parent, ...sort(byParent.get(parent.id) ?? [])]);
}
