export interface ICategoryBreakdown {
  category: string;
  count: number;
  avgPrice: number;
  minPrice: number;
  maxPrice: number;
}

export interface IRecentProduct {
  _id: string;
  name: string;
  price: number;
  category: string;
  image?: { url: string } | string;
  createdAt: string;
}

export interface IRecentUser {
  _id: string;
  name: string;
  email: string;
  role: string;
  isConfirmed: boolean;
  createdAt: string;
}

export interface IDashboardStats {
  products: {
    total: number;
    categoriesInUse: number;
    avgPrice: number;
    minPrice: number;
    maxPrice: number;
    categories: ICategoryBreakdown[];
    latest: IRecentProduct[];
  };
  users: {
    total: number;
    admins: number;
    regular: number;
    confirmed: number;
    unconfirmed: number;
    latest: IRecentUser[];
  };
}
