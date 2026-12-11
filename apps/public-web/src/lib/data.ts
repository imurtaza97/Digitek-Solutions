import {
  connectToDatabase,
  ServiceModel,
  ProductModel,
  ProjectModel,
  CategoryModel,
  BusinessSettingsModel,
} from '@digitek/database';
import {
  DEFAULT_BUSINESS_SETTINGS,
  IService,
  IProduct,
  IProject,
  ICategory,
  IBusinessSettings,
} from '@digitek/shared';

export async function getBusinessSettings(): Promise<IBusinessSettings> {
  try {
    await connectToDatabase();
    const settings = await BusinessSettingsModel.findOne().lean();
    if (!settings) {
      return DEFAULT_BUSINESS_SETTINGS as IBusinessSettings;
    }
    return JSON.parse(JSON.stringify(settings)) as IBusinessSettings;
  } catch (error) {
    console.error('Error fetching settings:', error);
    return DEFAULT_BUSINESS_SETTINGS as IBusinessSettings;
  }
}

export async function getFeaturedServices(): Promise<IService[]> {
  try {
    await connectToDatabase();
    const services = await ServiceModel.find({
      isPublished: true,
      isFeatured: true,
    })
      .populate('categoryId')
      .sort({ displayOrder: 1, createdAt: -1 })
      .limit(6)
      .lean();
    return JSON.parse(JSON.stringify(services)) as IService[];
  } catch (error) {
    console.error('Error fetching featured services:', error);
    return [];
  }
}

export async function getAllServices(pillar?: string): Promise<IService[]> {
  try {
    await connectToDatabase();
    let query: Record<string, unknown> = { isPublished: true };

    if (pillar) {
      const categories = await CategoryModel.find({
        pillar,
        type: 'SERVICE',
      }).select('_id');
      const catIds = categories.map((c) => c._id);
      query = { ...query, categoryId: { $in: catIds } };
    }

    const services = await ServiceModel.find(query)
      .populate('categoryId')
      .sort({ displayOrder: 1, createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(services)) as IService[];
  } catch (error) {
    console.error('Error fetching services:', error);
    return [];
  }
}

export async function getServiceBySlug(slug: string): Promise<IService | null> {
  try {
    await connectToDatabase();
    const service = await ServiceModel.findOne({ slug, isPublished: true })
      .populate('categoryId')
      .lean();
    return service ? (JSON.parse(JSON.stringify(service)) as IService) : null;
  } catch (error) {
    console.error('Error fetching service by slug:', error);
    return null;
  }
}

export async function getFeaturedProducts(): Promise<IProduct[]> {
  try {
    await connectToDatabase();
    const products = await ProductModel.find({
      isPublished: true,
      isFeatured: true,
    })
      .populate('categoryId')
      .sort({ createdAt: -1 })
      .limit(4)
      .lean();
    return JSON.parse(JSON.stringify(products)) as IProduct[];
  } catch (error) {
    console.error('Error fetching featured products:', error);
    return [];
  }
}

export async function getProducts(filters?: {
  categorySlug?: string;
  query?: string;
  status?: string;
}): Promise<IProduct[]> {
  try {
    await connectToDatabase();
    const filterQuery: Record<string, unknown> = { isPublished: true };

    if (filters?.categorySlug) {
      const category = await CategoryModel.findOne({
        slug: filters.categorySlug,
      }).select('_id');
      if (category) {
        filterQuery.categoryId = category._id;
      }
    }

    if (filters?.status) {
      filterQuery.availabilityStatus = filters.status;
    }

    if (filters?.query) {
      const q = filters.query.trim();
      filterQuery.$or = [
        { name: { $regex: q, $options: 'i' } },
        { shortDescription: { $regex: q, $options: 'i' } },
        { sku: { $regex: q, $options: 'i' } },
      ];
    }

    const products = await ProductModel.find(filterQuery)
      .populate('categoryId')
      .sort({ createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(products)) as IProduct[];
  } catch (error) {
    console.error('Error fetching products:', error);
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<IProduct | null> {
  try {
    await connectToDatabase();
    const product = await ProductModel.findOne({ slug, isPublished: true })
      .populate('categoryId')
      .lean();
    return product ? (JSON.parse(JSON.stringify(product)) as IProduct) : null;
  } catch (error) {
    console.error('Error fetching product by slug:', error);
    return null;
  }
}

export async function getFeaturedProjects(): Promise<IProject[]> {
  try {
    await connectToDatabase();
    const projects = await ProjectModel.find({
      isPublished: true,
      isFeatured: true,
    })
      .populate('categoryId')
      .sort({ createdAt: -1 })
      .limit(3)
      .lean();
    return JSON.parse(JSON.stringify(projects)) as IProject[];
  } catch (error) {
    console.error('Error fetching featured projects:', error);
    return [];
  }
}

export async function getAllProjects(pillar?: string): Promise<IProject[]> {
  try {
    await connectToDatabase();
    let query: Record<string, unknown> = { isPublished: true };

    if (pillar) {
      const categories = await CategoryModel.find({
        pillar,
        type: 'SERVICE',
      }).select('_id');
      const catIds = categories.map((c) => c._id);
      query = { ...query, categoryId: { $in: catIds } };
    }

    const projects = await ProjectModel.find(query)
      .populate('categoryId')
      .sort({ createdAt: -1 })
      .lean();
    return JSON.parse(JSON.stringify(projects)) as IProject[];
  } catch (error) {
    console.error('Error fetching projects:', error);
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<IProject | null> {
  try {
    await connectToDatabase();
    const project = await ProjectModel.findOne({ slug, isPublished: true })
      .populate('categoryId')
      .lean();
    return project ? (JSON.parse(JSON.stringify(project)) as IProject) : null;
  } catch (error) {
    console.error('Error fetching project by slug:', error);
    return null;
  }
}

export async function getCategories(
  type?: 'SERVICE' | 'PROJECT' | 'PRODUCT'
): Promise<ICategory[]> {
  try {
    await connectToDatabase();
    const query: Record<string, unknown> = { isPublished: true };
    if (type) {
      query.type = type;
    }
    const categories = await CategoryModel.find(query)
      .sort({ displayOrder: 1, name: 1 })
      .lean();
    return JSON.parse(JSON.stringify(categories)) as ICategory[];
  } catch (error) {
    console.error('Error fetching categories:', error);
    return [];
  }
}
