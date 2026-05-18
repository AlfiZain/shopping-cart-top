import styles from './Home.module.css';

import Hero from '../../components/Hero/Hero';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import InfoCard from '../../components/InfoCard/InfoCard';
import InfoCardLink from '../../components/InfoCard/InfoCardLink';

const categories = [
  {
    title: 'Electronics',
    description: 'Latest gadgets and smart devices.',
    href: '/shop?category=electronics',
  },
  {
    title: "Men's Fashion",
    description: 'Modern outfits for everyday style.',
    href: `/shop?category=${encodeURIComponent("men's clothing")}`,
  },
  {
    title: "Women's Fashion",
    description: 'Elegant and trendy collections.',
    href: `/shop?category=${encodeURIComponent("women's clothing")}`,
  },
  {
    title: 'Jewelry',
    description: 'Luxury accessories and essentials.',
    href: '/shop?category=jewelery',
  },
];

const features = [
  {
    title: 'Fast Delivery',
    description:
      'Get your favorite products delivered quickly and safely to your door.',
  },
  {
    title: 'Secure Payment',
    description:
      'Your transactions are protected with trusted and secure payment methods.',
  },
  {
    title: 'Premium Quality',
    description:
      'Carefully selected products with high-quality standards and reliability.',
  },
];

export default function Home() {
  return (
    <main>
      <Hero />

      <section className={styles.section}>
        <SectionHeader badge="Categories" title="Browse Popular Categories" />

        <div className={styles.grid}>
          {categories.map((category) => (
            <InfoCardLink
              key={category.title}
              title={category.title}
              description={category.description}
              href={category.href}
            />
          ))}
        </div>
      </section>

      <section className={styles.section}>
        <SectionHeader
          badge="Why Choose Us"
          title="Designed For Better Shopping"
        />

        <div className={styles.grid}>
          {features.map((feature) => (
            <InfoCard
              key={feature.title}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </section>
    </main>
  );
}
