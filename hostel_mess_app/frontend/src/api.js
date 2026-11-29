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
    ac: s.getPropertyValue('--ac').trim() || '#4f8ef7',
    ac2: s.getPropertyValue('--ac2').trim() || '#7c3aed',
    green: s.getPropertyValue('--green').trim() || '#10b981',
    orange: s.getPropertyValue('--orange').trim() || '#f59e0b',
    red: s.getPropertyValue('--red').trim() || '#ef4444',
    tx: s.getPropertyValue('--tx').trim() || '#1b1f2e',
    mut: s.getPropertyValue('--mut').trim() || '#6b7280',
    bd: s.getPropertyValue('--bd').trim() || '#e5e7eb',
    card: s.getPropertyValue('--card').trim() || '#fff',
  };
}
