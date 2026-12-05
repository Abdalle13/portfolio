import bcrypt from 'bcrypt';
import { connectDatabase, disconnectDatabase } from '../config/database';
import { env } from '../config/env';
import {
  Admin,
  Profile,
  Project,
  Skill,
  Education,
  Service,
  SiteSetting,
} from '../models';

export const seedDatabase = async () => {
  try {
    console.log('[SEED] Connecting to database...');
    await connectDatabase();

    // 1. Seed or update Admin
    const existingAdmin = await Admin.findOne({ email: env.ADMIN_EMAIL.toLowerCase() });
    if (!existingAdmin) {
      const passwordHash = await bcrypt.hash(env.ADMIN_INITIAL_PASSWORD, 12);
      await Admin.create({
        name: env.ADMIN_NAME,
        email: env.ADMIN_EMAIL.toLowerCase(),
        passwordHash,
      });
      console.log(`[SEED] Created default admin (${env.ADMIN_EMAIL})`);
    } else {
      console.log(`[SEED] Admin already exists (${env.ADMIN_EMAIL})`);
    }

    // 2. Seed Profile
    const existingProfile = await Profile.findOne();
    if (!existingProfile) {
      await Profile.create({
        name: 'Abdalle Hussein',
        title: 'Full-Stack Developer',
        location: 'Mogadishu, Somalia',
        email: 'abdullahihusein103@gmail.com',
        about:
          'I am a Full-Stack Developer with over 1 year of hands-on experience building websites, management systems, and web apps with React, Node.js, and MongoDB.',
        heroImage: '',
        aboutImage: '',
        cv: '',
      });
      console.log('[SEED] Default profile initialized.');
    } else {
      if (!existingProfile.about.includes('1+ year') && !existingProfile.about.includes('1 year')) {
        existingProfile.about =
          'I am a Full-Stack Developer with over 1 year of hands-on experience building websites, management systems, and web apps with React, Node.js, and MongoDB.';
        await existingProfile.save();
        console.log('[SEED] Updated profile with 1+ year experience.');
      }
    }

    // 3. Seed Skills
    const skillCount = await Skill.countDocuments();
    if (skillCount === 0) {
      const defaultSkills = [
        // Frontend (7)
        { name: 'HTML', category: 'Frontend', order: 1 },
        { name: 'CSS', category: 'Frontend', order: 2 },
        { name: 'JavaScript', category: 'Frontend', order: 3 },
        { name: 'TypeScript', category: 'Frontend', order: 4 },
        { name: 'React', category: 'Frontend', order: 5 },
        { name: 'Next.js', category: 'Frontend', order: 6 },
        { name: 'Tailwind CSS', category: 'Frontend', order: 7 },
        // Backend (4)
        { name: 'Node.js', category: 'Backend', order: 8 },
        { name: 'Express.js', category: 'Backend', order: 9 },
        { name: 'REST APIs', category: 'Backend', order: 10 },
        { name: 'Mongoose', category: 'Backend', order: 11 },
        // Database & Backend Services (2)
        { name: 'MongoDB', category: 'Database', order: 12 },
        { name: 'Supabase', category: 'Database', order: 13 },
        // Tools & Platforms (6)
        { name: 'Git', category: 'Tools & Platforms', order: 14 },
        { name: 'GitHub', category: 'Tools & Platforms', order: 15 },
        { name: 'VS Code', category: 'Tools & Platforms', order: 16 },
        { name: 'Postman', category: 'Tools & Platforms', order: 17 },
        { name: 'Netlify', category: 'Tools & Platforms', order: 18 },
        { name: 'ImageKit', category: 'Tools & Platforms', order: 19 },
      ];

      await Skill.insertMany(defaultSkills);
      console.log(`[SEED] Inserted ${defaultSkills.length} default skills.`);
    }

    // 4. Seed Projects
    const projectCount = await Project.countDocuments();
    if (projectCount === 0) {
      const defaultProjects = [
        {
          title: 'AgriSense',
          slug: 'agrisense',
          description:
            'A farm and crop monitoring web app that helps farmers track soil conditions, watering schedules, and harvest data.',
          technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
          githubUrl: 'https://github.com/Abdalle13/agrisense',
          liveUrl: '',
          featured: true,
          published: true,
          order: 1,
        },
        {
          title: 'Al-Hikma School Management System',
          slug: 'al-hikma-school-management-system',
          description:
            'A complete school portal for managing student admissions, daily attendance, exam marks, teacher classes, and fee payments.',
          technologies: ['React', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
          githubUrl: 'https://github.com/Abdalle13/al-hikma-school',
          liveUrl: '',
          featured: true,
          published: true,
          order: 2,
        },
        {
          title: 'KOBAC Electronics',
          slug: 'kobac-electronics',
          description:
            'An online electronics store and stock management system with product search, cart checkout, and real-time inventory tracking.',
          technologies: ['Next.js', 'TypeScript', 'MongoDB', 'Tailwind CSS'],
          githubUrl: 'https://github.com/Abdalle13/kobac-electronics',
          liveUrl: '',
          featured: true,
          published: true,
          order: 3,
        },
        {
          title: 'SmartClinic',
          slug: 'smartclinic',
          description:
            'A clinic management web app for booking patient appointments, managing doctor schedules, and storing visit records.',
          technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'],
          githubUrl: 'https://github.com/Abdalle13/smartclinic',
          liveUrl: '',
          featured: false,
          published: true,
          order: 4,
        },
        {
          title: 'Barwaaqo Restaurant Management System',
          slug: 'barwaaqo-restaurant-management-system',
          description:
            'A restaurant POS and order management system covering table orders, kitchen tickets, billing, and daily sales reports.',
          technologies: ['React', 'TypeScript', 'Express.js', 'MongoDB', 'Tailwind CSS'],
          githubUrl: 'https://github.com/Abdalle13/barwaaqo-restaurant',
          liveUrl: '',
          featured: false,
          published: true,
          order: 5,
        },
      ];

      await Project.insertMany(defaultProjects);
      console.log(`[SEED] Inserted ${defaultProjects.length} portfolio projects.`);
    }

    // 5. Seed Education
    const educationCount = await Education.countDocuments();
    if (educationCount === 0) {
      const defaultEducation = [
        {
          institution: 'Ibnu Quzayma Primary and Secondary School',
          level: 'Primary Education',
          degree: 'Primary Certificate',
          startYear: '2015',
          endYear: '2019',
          description: 'Primary and intermediate school studies.',
          order: 1,
        },
        {
          institution: 'Al-Imra Primary and Secondary School',
          level: 'Secondary Education',
          degree: 'Secondary School Certificate',
          startYear: '2019',
          endYear: '2022',
          description: 'Completed secondary school with a focus on mathematics and science.',
          order: 2,
        },
        {
          institution: 'Jamhuriya University of Science and Technology (JUST)',
          level: 'Undergraduate',
          degree: 'BSc in Computer Science',
          startYear: '2022',
          endYear: '2026',
          description: 'Studied computer science, programming, data structures, databases, and web development.',
          order: 3,
        },
      ];

      await Education.insertMany(defaultEducation);
      console.log(`[SEED] Inserted ${defaultEducation.length} education entries.`);
    }

    // 6. Seed Services
    const serviceCount = await Service.countDocuments();
    if (serviceCount === 0) {
      const defaultServices = [
        {
          title: 'Full-Stack Web Applications',
          description:
            'Custom web applications built from start to finish with React, TypeScript, Node.js, and MongoDB.',
          icon: 'Layers',
          order: 1,
          active: true,
        },
        {
          title: 'Business Websites',
          description:
            'Clean, mobile-friendly company websites designed to showcase your business and help customers reach you.',
          icon: 'Globe',
          order: 2,
          active: true,
        },
        {
          title: 'E-commerce Applications',
          description:
            'Online shops with product search, shopping carts, order management, and stock tracking.',
          icon: 'ShoppingBag',
          order: 3,
          active: true,
        },
        {
          title: 'School Management Systems',
          description:
            'Web portals for student registration, attendance, exam marks, class timetables, and fee tracking.',
          icon: 'GraduationCap',
          order: 4,
          active: true,
        },
        {
          title: 'Restaurant Management Systems',
          description:
            'Order taking, kitchen screen updates, table tracking, billing, and daily sales summaries.',
          icon: 'UtensilsCrossed',
          order: 5,
          active: true,
        },
      ];

      await Service.insertMany(defaultServices);
      console.log(`[SEED] Inserted ${defaultServices.length} service entries.`);
    }

    // 7. Seed Site Settings
    const settingCount = await SiteSetting.countDocuments();
    if (settingCount === 0) {
      await SiteSetting.create({
        siteTitle: 'Abdalle Hussein | Full-Stack Developer',
        siteDescription:
          'Personal portfolio of Abdalle Hussein, a Full-Stack Developer with 1+ year of experience based in Mogadishu, Somalia.',
        socialLinks: {
          github: 'https://github.com/Abdalle13',
          linkedin: 'https://linkedin.com',
          instagram: 'https://instagram.com',
          tiktok: 'https://tiktok.com',
        },
        contactEmail: 'abdullahihusein103@gmail.com',
        footerText: '© Abdalle Hussein. All rights reserved.',
        seoTitle: 'Abdalle Hussein | Full-Stack Developer',
        seoDescription:
          'Full-Stack Developer with 1+ year of experience building websites, management systems, and web apps in Mogadishu, Somalia.',
      });
      console.log('[SEED] Default site settings initialized.');
    }

    console.log('[SEED] Database seeding completed successfully.');
  } catch (error) {
    console.error('[SEED] Error seeding database:', error);
    throw error;
  } finally {
    await disconnectDatabase();
  }
};

// Allow running directly via CLI (tsx src/utils/seed.ts)
if (require.main === module) {
  seedDatabase()
    .then(() => {
      console.log('[SEED] Seed script exited.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('[SEED] Failed to seed database:', err);
      process.exit(1);
    });
}
