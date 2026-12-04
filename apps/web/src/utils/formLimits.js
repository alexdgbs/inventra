export const FORM_LIMITS = {
  service: {
    name: { min: 2, max: 120 },
    description: { min: 10, max: 1000 },
    price: { min: 0, max: 99999999.99 },
  },
  category: {
    name: { min: 2, max: 80 },
  },
  inquiry: {
    name: { min: 2, max: 100 },
    email: { max: 254 },
    message: { min: 10, max: 1000 },
  },
  login: {
    username: { min: 3, max: 50 },
    password: { min: 6, max: 100 },
  },
};
