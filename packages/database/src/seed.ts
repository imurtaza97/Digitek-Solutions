import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';

// Load .env from project root
dotenv.config({ path: path.resolve(__dirname, '../../../.env') });

import { connectToDatabase } from './connection';
import { CategoryModel } from './models/Category';
import { ServiceModel } from './models/Service';
import { ProductModel } from './models/Product';
import { ProjectModel } from './models/Project';
import { BusinessSettingsModel } from './models/BusinessSettings';
import { AdminModel } from './models/Admin';
import { DEFAULT_BUSINESS_SETTINGS } from '@digitek/shared';

async function seed() {
  console.log('Connecting to MongoDB Atlas...');
  await connectToDatabase();
  console.log('Connected successfully!');

  // 1. Business Settings
  console.log('Seeding Business Settings...');
  await BusinessSettingsModel.deleteMany({});
  await BusinessSettingsModel.create({
    ...DEFAULT_BUSINESS_SETTINGS,
    tagline: 'Enterprise IT Solutions, Hardware Sales & CCTV Surveillance in Viramgam',
    phonePrimary: '+91 98250 12345',
    whatsappNumber: '919825012345',
    emailPrimary: 'info@digiteksolutions.in',
  });

  // 2. Admin User
  console.log('Seeding Default Admin...');
  await AdminModel.deleteMany({});
  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash('Admin@Digitek2026', salt);
  await AdminModel.create({
    username: 'admin',
    email: 'admin@digiteksolutions.in',
    passwordHash,
    status: 'ACTIVE',
  });

  // 3. Categories
  console.log('Seeding Categories...');
  await CategoryModel.deleteMany({});

  const categories = await CategoryModel.insertMany([
    // Software & Digital
    {
      name: 'Web & App Development',
      slug: 'web-app-development',
      type: 'SERVICE',
      pillar: 'SOFTWARE_DIGITAL',
      description: 'Modern, high-speed custom web applications and business software.',
      iconName: 'Code2',
      displayOrder: 1,
      isPublished: true,
    },
    {
      name: 'Business Software Solutions',
      slug: 'business-software-solutions',
      type: 'SERVICE',
      pillar: 'SOFTWARE_DIGITAL',
      description: 'Inventory, billing, and custom automation tools.',
      iconName: 'FileCode2',
      displayOrder: 2,
      isPublished: true,
    },
    // IT Infrastructure
    {
      name: 'Computer & Laptop Repair',
      slug: 'computer-laptop-repair',
      type: 'SERVICE',
      pillar: 'IT_INFRASTRUCTURE',
      description: 'Component-level motherboard repair, screen replacements, and OS recovery.',
      iconName: 'Wrench',
      displayOrder: 3,
      isPublished: true,
    },
    {
      name: 'Networking & LAN Solutions',
      slug: 'networking-lan-solutions',
      type: 'SERVICE',
      pillar: 'IT_INFRASTRUCTURE',
      description: 'Structured Cat6 cabling, Wi-Fi mesh systems, and router configurations.',
      iconName: 'Network',
      displayOrder: 4,
      isPublished: true,
    },
    // Security & CCTV
    {
      name: 'CCTV Camera Installation',
      slug: 'cctv-camera-installation',
      type: 'SERVICE',
      pillar: 'SECURITY_CCTV',
      description: 'High definition IP and HD-TVI camera setups with night vision.',
      iconName: 'ShieldCheck',
      displayOrder: 5,
      isPublished: true,
    },
    {
      name: 'DVR/NVR & Remote Viewing',
      slug: 'dvr-nvr-remote-viewing',
      type: 'SERVICE',
      pillar: 'SECURITY_CCTV',
      description: 'Network Video Recorder configuration and instant smartphone live view.',
      iconName: 'MonitorCheck',
      displayOrder: 6,
      isPublished: true,
    },
    // Products
    {
      name: 'Laptops',
      slug: 'laptops',
      type: 'PRODUCT',
      pillar: 'COMPUTER_SALES',
      description: 'Business, student, and performance laptops from Dell, HP, and Lenovo.',
      iconName: 'Laptop',
      displayOrder: 7,
      isPublished: true,
    },
    {
      name: 'Desktop Computers',
      slug: 'desktop-computers',
      type: 'PRODUCT',
      pillar: 'COMPUTER_SALES',
      description: 'Custom assembled PC builds and branded desktop towers.',
      iconName: 'Monitor',
      displayOrder: 8,
      isPublished: true,
    },
    {
      name: 'Storage & Components',
      slug: 'storage-components',
      type: 'PRODUCT',
      pillar: 'COMPUTER_SALES',
      description: 'NVMe SSDs, DDR4/DDR5 RAM, power supplies, and internal parts.',
      iconName: 'HardDrive',
      displayOrder: 9,
      isPublished: true,
    },
    {
      name: 'CCTV Equipment & Accessories',
      slug: 'cctv-equipment-accessories',
      type: 'PRODUCT',
      pillar: 'SECURITY_CCTV',
      description: 'Dome/Bullet cameras, BNC connectors, power supplies, and cabling.',
      iconName: 'Camera',
      displayOrder: 10,
      isPublished: true,
    },
    // Projects
    {
      name: 'Commercial Surveillance',
      slug: 'commercial-surveillance',
      type: 'PROJECT',
      pillar: 'SECURITY_CCTV',
      description: 'Surveillance deployments for factories, offices, and retail showrooms.',
      iconName: 'ShieldAlert',
      displayOrder: 11,
      isPublished: true,
    },
    {
      name: 'Enterprise IT Setup',
      slug: 'enterprise-it-setup',
      type: 'PROJECT',
      pillar: 'IT_INFRASTRUCTURE',
      description: 'End-to-end office networking, workstations, and server racks.',
      iconName: 'Server',
      displayOrder: 12,
      isPublished: true,
    },
  ]);

  const catMap = new Map(categories.map((c) => [c.slug, c._id]));

  // 4. Services
  console.log('Seeding Services...');
  await ServiceModel.deleteMany({});
  await ServiceModel.insertMany([
    {
      title: 'Complete CCTV Security & Surveillance Setup',
      slug: 'complete-cctv-security-surveillance-setup',
      categoryId: catMap.get('cctv-camera-installation'),
      shortDescription:
        'End-to-end installation of 2MP to 4K Ultra HD IP/Analog cameras with remote live phone streaming and night vision.',
      detailedDescription: `### Professional CCTV Surveillance for Homes, Shops & Factories in Viramgam

We provide complete security camera solutions customized to your premises:
- **High-Definition Clarity:** 2MP, 4MP, and 4K Ultra HD video recording with crisp face and vehicle license plate recognition.
- **Color Night Vision:** Full-color monitoring even in complete pitch darkness.
- **Mobile Live Streaming:** Real-time smartphone access via dedicated secure mobile apps for Android and iOS.
- **Commercial & Industrial Grade:** Metal weather-proof bullet cameras suitable for Gujarat summer temperatures and monsoons.
- **Storage & Backup:** High-end surveillance hard drives (Western Digital Purple / Seagate SkyHawk) with motion-triggered recording.`,
      coverImage: {
        url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80',
        fileId: 'cctv_cover_01',
        altText: 'CCTV Camera Surveillance Installation',
      },
      isFeatured: true,
      isPublished: true,
      displayOrder: 1,
    },
    {
      title: 'Laptop & Desktop Motherboard Level Repair',
      slug: 'laptop-desktop-motherboard-repair',
      categoryId: catMap.get('computer-laptop-repair'),
      shortDescription:
        'Specialized chip-level diagnostics, IC replacement, liquid damage recovery, and hinge/display repairs.',
      detailedDescription: `### Expert Computer Hardware Servicing

Equipped with advanced diagnostic tools, Digitek Solutions fixes computer hardware faults down to the circuit level:
- **Display Replacements:** Cracked LED/IPS screens replaced with genuine OEM panels.
- **Charging & Power Issues:** Short-circuit detection, DC jack replacement, and power IC repairs.
- **Overheating & Thermal Paste:** Deep ultrasonic fan cleaning and high-performance thermal compound repasting.
- **Data Recovery:** Emergency extraction of sensitive files from damaged hard drives and crashed operating systems.`,
      coverImage: {
        url: 'https://images.unsplash.com/photo-1588508065123-287b28e013da?auto=format&fit=crop&w=1200&q=80',
        fileId: 'laptop_repair_01',
        altText: 'Computer and Laptop Motherboard Repair',
      },
      isFeatured: true,
      isPublished: true,
      displayOrder: 2,
    },
    {
      title: 'Office LAN Networking & Wi-Fi Mesh Deployment',
      slug: 'office-lan-networking-wifi-mesh',
      categoryId: catMap.get('networking-lan-solutions'),
      shortDescription:
        'Structured Cat6 networking, patch panel termination, managed switches, and seamless high-speed Wi-Fi coverage.',
      detailedDescription: `### High-Speed Reliable Business Networking

Eliminate dead zones and connection drops with our enterprise networking solutions:
- **Structured Cabling:** Clean Cat6 / Cat6A cabling with organized cable management and server racks.
- **Enterprise Wi-Fi 6:** Seamless roaming access points ensuring maximum throughput across multi-floor buildings.
- **Router & Firewall Setup:** Bandwidth balancing, guest network isolation, and secure VPN setup.`,
      coverImage: {
        url: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
        fileId: 'networking_cover_01',
        altText: 'LAN Structured Cabling and Network Racks',
      },
      isFeatured: true,
      isPublished: true,
      displayOrder: 3,
    },
    {
      title: 'Custom Web & Business Application Development',
      slug: 'custom-web-application-development',
      categoryId: catMap.get('web-app-development'),
      shortDescription:
        'Modern, lightning-fast web applications, company websites, and custom billing/inventory software.',
      detailedDescription: `### Digital Transformation for Modern Enterprises

We build responsive, search-engine-optimized, and ultra-secure web applications:
- **Next.js & React Frameworks:** Blazing speed, mobile-first design, and state-of-the-art aesthetics.
- **Business Automation:** Tailored ERP, inventory tracking, and invoice generation tools.
- **Zero Maintenance Cloud Hosting:** Modern cloud architectures designed for 99.9% uptime.`,
      coverImage: {
        url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        fileId: 'web_dev_cover_01',
        altText: 'Web Application and Software Engineering',
      },
      isFeatured: true,
      isPublished: true,
      displayOrder: 4,
    },
  ]);

  // 5. Products
  console.log('Seeding Products...');
  await ProductModel.deleteMany({});
  await ProductModel.insertMany([
    {
      name: 'Dell Latitude 3420 Business Laptop',
      slug: 'dell-latitude-3420-business-laptop',
      sku: 'DELL-LAT-3420',
      categoryId: catMap.get('laptops'),
      shortDescription:
        'Intel Core i5 11th Gen, 16GB DDR4 RAM, 512GB NVMe SSD, 14" Full HD Antiglare Display, Windows 11 Pro.',
      detailedDescription:
        'A durable, high-performance laptop engineered for business professionals, accounting software, and intensive daily multitasking.',
      specifications: [
        { key: 'Processor', value: 'Intel Core i5-1135G7 (Up to 4.2 GHz)' },
        { key: 'Memory (RAM)', value: '16 GB DDR4 3200MHz' },
        { key: 'Storage', value: '512 GB M.2 PCIe NVMe SSD' },
        { key: 'Display', value: '14.0-inch FHD (1920 x 1080) Anti-Glare' },
        { key: 'Operating System', value: 'Windows 11 Professional 64-bit' },
        { key: 'Warranty', value: '1 Year Digitek Solutions On-Site Support' },
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80',
          fileId: 'prod_dell_01',
          altText: 'Dell Latitude 3420 Business Laptop',
        },
      ],
      sellingPrice: 42990,
      showPricePublicly: true,
      availabilityStatus: 'IN_STOCK',
      isFeatured: true,
      isPublished: true,
    },
    {
      name: 'Hikvision 4-Channel 2MP Full HD CCTV Surveillance Kit',
      slug: 'hikvision-4ch-2mp-full-hd-cctv-kit',
      sku: 'HIK-4CH-2MP-KIT',
      categoryId: catMap.get('cctv-equipment-accessories'),
      shortDescription:
        'Includes 4 Weatherproof HD Cameras (2 Dome + 2 Bullet), 4-CH Turbo HD DVR, 1TB SkyHawk Surveillance HDD & Cables.',
      detailedDescription:
        'Complete DIY or professional installation package with crystal clear 1080p recording, IR infrared night vision up to 20 meters, and instant mobile app notification support.',
      specifications: [
        { key: 'Camera Resolution', value: '1080p Full HD (2.0 Megapixel)' },
        { key: 'DVR Channels', value: '4 Channels with H.265+ Compression' },
        { key: 'Storage Included', value: '1TB Western Digital Purple / Seagate SkyHawk' },
        { key: 'Night Vision', value: 'Smart IR up to 20 meters' },
        { key: 'Mobile App Support', value: 'Hik-Connect (iOS & Android)' },
        { key: 'Warranty', value: '2 Years Manufacturer Replacement Warranty' },
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=800&q=80',
          fileId: 'prod_hik_01',
          altText: 'Hikvision 4 Channel CCTV Kit',
        },
      ],
      sellingPrice: 11499,
      showPricePublicly: true,
      availabilityStatus: 'IN_STOCK',
      isFeatured: true,
      isPublished: true,
    },
    {
      name: 'High Performance Custom Office Desktop PC',
      slug: 'custom-office-desktop-pc',
      sku: 'DIGI-PC-CORE-I5',
      categoryId: catMap.get('desktop-computers'),
      shortDescription:
        'Intel Core i5 12th Gen, 16GB RAM, 500GB Gen4 NVMe SSD, Gigabyte Motherboard, 450W SMPS, Elegant Black Tower.',
      detailedDescription:
        'Assembled by Digitek technicians with premium Japanese capacitors, tested for 72 hours continuously for rock-solid stability in demanding office environments.',
      specifications: [
        { key: 'Processor', value: 'Intel Core i5 12400 (6 Cores, 12 Threads)' },
        { key: 'Motherboard', value: 'Gigabyte H610M Ultra Durable' },
        { key: 'RAM', value: '16GB Crucial DDR4 3200MHz' },
        { key: 'SSD', value: 'Kingston 500GB NV2 M.2 NVMe' },
        { key: 'Cabinet & SMPS', value: 'Frontech / Ant Esports Mid Tower with 450W PSU' },
        { key: 'Warranty', value: '3 Years Component Warranty' },
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=800&q=80',
          fileId: 'prod_custom_pc_01',
          altText: 'Custom Office Desktop Computer',
        },
      ],
      sellingPrice: 28500,
      showPricePublicly: true,
      availabilityStatus: 'IN_STOCK',
      isFeatured: true,
      isPublished: true,
    },
    {
      name: 'Crucial 1TB PCIe Gen4 NVMe M.2 SSD Upgrade Kit',
      slug: 'crucial-1tb-gen4-nvme-ssd',
      sku: 'CRUCIAL-P3P-1TB',
      categoryId: catMap.get('storage-components'),
      shortDescription:
        'Sequential read speeds up to 5000 MB/s. Instant upgrade for slow laptops and desktop workstations.',
      detailedDescription:
        'Boost your laptop boot speed to under 8 seconds. Includes free data migration and OS cloning service at our Viramgam store.',
      specifications: [
        { key: 'Capacity', value: '1000 GB (1 TB)' },
        { key: 'Interface', value: 'PCIe NVMe Gen 4.0 x4' },
        { key: 'Read Speed', value: 'Up to 5,000 MB/s' },
        { key: 'Write Speed', value: 'Up to 4,200 MB/s' },
        { key: 'Warranty', value: '5 Years Manufacturer Limited Warranty' },
      ],
      images: [
        {
          url: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
          fileId: 'prod_ssd_01',
          altText: 'Crucial NVMe M.2 Solid State Drive',
        },
      ],
      sellingPrice: 5699,
      showPricePublicly: true,
      availabilityStatus: 'IN_STOCK',
      isFeatured: false,
      isPublished: true,
    },
  ]);

  // 6. Projects
  console.log('Seeding Projects...');
  await ProjectModel.deleteMany({});
  await ProjectModel.insertMany([
    {
      title: '16-Camera 4K Surveillance Network for Manufacturing Plant',
      slug: '16-camera-4k-surveillance-manufacturing-plant',
      categoryId: catMap.get('commercial-surveillance'),
      shortDescription:
        'Turnkey industrial security surveillance deployment with optical fiber backbone and 30-day continuous backup.',
      detailedDescription: `### Project Scope & Execution
- Deployed 16 weatherproof bullet IP cameras covering production floors, inventory warehouses, and dispatch gates.
- Laid 450 meters of outdoor shielded Cat6 cabling with surge protection to withstand lightning and power fluctuations.
- Configured 16-channel NVR with dual monitor display in the main security office and encrypted smartphone live view for the owners.`,
      featuredImage: {
        url: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80',
        fileId: 'proj_industrial_01',
        altText: 'Industrial CCTV installation in Viramgam',
      },
      technologiesUsed: ['4K IP Cameras', 'Cat6 Outdoor', '16-CH NVR', 'Fiber Media Converter'],
      clientLocation: 'GIDC Industrial Area, Viramgam, Gujarat',
      completionDate: new Date('2026-08-15'),
      isFeatured: true,
      isPublished: true,
    },
    {
      title: 'Complete Corporate IT & Workstation Infrastructure Setup',
      slug: 'corporate-it-workstation-setup',
      categoryId: catMap.get('enterprise-it-setup'),
      shortDescription:
        'Setup of 12 multi-monitor workstations, centralized NAS file server, Gigabit switching, and network printing.',
      detailedDescription: `### Turnkey IT Workspace Setup
- Assembled and deployed 12 high-efficiency Core i5 workstations with dual-monitor display arms.
- Installed Synology 2-Bay NAS for centralized automated daily document backups with RAID 1 redundancy.
- Networked high-capacity multi-function laser printers with departmental access controls.`,
      featuredImage: {
        url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1200&q=80',
        fileId: 'proj_corporate_01',
        altText: 'Corporate Office IT Setup',
      },
      technologiesUsed: ['Gigabit LAN', 'Synology NAS', 'Dell Core i5', 'Structured Cabling'],
      clientLocation: 'Station Road, Viramgam',
      completionDate: new Date('2026-09-20'),
      isFeatured: true,
      isPublished: true,
    },
  ]);

  console.log('Seeding completed successfully!');
  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error('Seeding error:', err);
  process.exit(1);
});
