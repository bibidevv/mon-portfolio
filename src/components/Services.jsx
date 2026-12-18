
import services from "../data/services";
import { useI18n } from "../i18n";
import "./services.css";

function Services() {
  const { lang } = useI18n();

  return (
    <div className="services-grid">
      {services.map((item, index) => {
        const service = lang === "en" ? { ...item, ...item.en } : item;

        return (
        <article
          className={`service-card service-${service.color} reveal-item`}
          key={service.title}
        >
          <div className="service-top">
            <span className="service-icon" aria-hidden="true">
              {service.icon}
            </span>
            <span className="service-number">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h3>{service.title}</h3>
          <p>{service.text}</p>
        </article>
        );
      })}
    </div>
  );
}

export default Services;
