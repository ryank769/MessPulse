export const JSON_HEADERS = { 'Content-Type': 'application/json' };

export const TABLES = [
  'Hostel',
  'Student',
  'Menu',
  'Meal',
  'Dish',
  'MealDish',
  'Attendance',
  'Feedback',
  'FoodPreparation',
  'FoodConsumption',
  'FoodWaste',
  'Ingredient',
  'DishIngredient',
  'Inventory',
];

export const REPORT_NAMES = [
  'Attendance per Meal',
  'Hostel-wise Attendance %',
  'Avg Rating per Meal',
  'Total Waste per Dish',
  'Waste > 15%',
  'Prepared vs Consumed',
  'Low Stock Ingredients',
  'Absences per Student',
];

export async function api(url, options) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || 'Request failed');
  }
  return data;
}

export function getThemeColors() {
  const s = getComputedStyle(document.documentElement);
  return {
    ac: s.getPropertyValue('--ac').trim() || '#60A5FA',
    ac2: s.getPropertyValue('--ac2').trim() || '#A78BFA',
    green: s.getPropertyValue('--green').trim() || '#2DD4BF',
    orange: s.getPropertyValue('--orange').trim() || '#FBBF24',
    red: s.getPropertyValue('--red').trim() || '#F87171',
    tx: s.getPropertyValue('--tx').trim() || '#E2E8F0',
    mut: s.getPropertyValue('--mut').trim() || '#94A3B8',
    bd: s.getPropertyValue('--bd').trim() || '#263449',
    divider: s.getPropertyValue('--divider').trim() || '#304158',
    card: s.getPropertyValue('--card').trim() || '#141E30',
  };
}
