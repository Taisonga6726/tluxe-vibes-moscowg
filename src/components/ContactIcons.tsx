import BrandRoundIcon from '@/components/BrandRoundIcon';
import { HOME_CONTACT } from '@/lib/home';

/** The owner's contact channels as round brand icons; one row shared by the home page and the catalog. */
const ContactIcons = ({ className = '' }: { className?: string }) => (
  <ul className={`contact-icons ${className}`} aria-label={HOME_CONTACT.linksLabel}>
    {HOME_CONTACT.links.map(l => {
      const external = !l.href.startsWith('mailto:');
      return (
        <li key={l.label}>
          <a href={l.href} className="contact-icons-link" {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
            <BrandRoundIcon name={l.icon} size="lg" />
            <span className="contact-icons-label">{l.label}</span>
          </a>
        </li>
      );
    })}
  </ul>
);

export default ContactIcons;
