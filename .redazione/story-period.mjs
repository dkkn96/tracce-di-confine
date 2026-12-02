export const FIRST_ATLAS_YEAR = 1800;

function displayStrings(value) {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(displayStrings);
  if (value && typeof value === "object") return Object.values(value).flatMap(displayStrings);
  return value == null ? [] : [String(value)];
}

/**
 * Validate the documented story interval without treating biographical or
 * inventory dates in the display label as the story's chronological scope.
 */
export function validateStoryPeriod(id, displayPeriod, explicitPeriod) {
  if (explicitPeriod != null) {
    if (typeof explicitPeriod !== "object" || Array.isArray(explicitPeriod)) {
      throw new Error(`${id}: storyPeriod must be an object with a numeric startYear.`);
    }
    const {startYear, endYear} = explicitPeriod;
    if (!Number.isInteger(startYear) || (endYear !== undefined && !Number.isInteger(endYear))) {
      throw new Error(`${id}: storyPeriod must use integer startYear and optional endYear values.`);
    }
    if (startYear < FIRST_ATLAS_YEAR) {
      throw new Error(`${id}: documented story period starts in ${startYear}, before the ${FIRST_ATLAS_YEAR} atlas boundary.`);
    }
    if (endYear !== undefined && endYear < startYear) {
      throw new Error(`${id}: storyPeriod endYear ${endYear} precedes startYear ${startYear}.`);
    }
    return {...explicitPeriod};
  }

  const years = displayStrings(displayPeriod)
    .flatMap(value => [...value.matchAll(/(?<!\d)\d{3,4}(?!\d)/g)].map(match => Number(match[0])));
  const earlierYears = [...new Set(years.filter(year => year < FIRST_ATLAS_YEAR))];
  if (earlierYears.length) {
    throw new Error(`${id}: displayed dates ${earlierYears.join(", ")} predate ${FIRST_ATLAS_YEAR}. ` +
      `They may describe a person's life or an inventory item. Add an explicit ` +
      `storyPeriod:{startYear,endYear} for the documented narrative; do not infer it from the era or display label.`);
  }
  return undefined;
}
