
import services from "../data/services";
import "./services.css";

function Services() {
  return (
    <div className="services-grid">
      {services.map((service, index) => (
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
      ))}
    </div>
  );
}

export default Services;
