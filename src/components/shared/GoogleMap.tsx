export function GoogleMap({ className = "" }: { className?: string }) {
  return (
    <div className={`overflow-hidden rounded-2xl ${className}`}>
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3316.5!2d-6.5726!3d32.8628!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda5b1a6b3f3f3f%3A0x0!2sOued+Zem%2C+Maroc!5e0!3m2!1sfr!2sma!4v1"
        width="100%"
        height="100%"
        style={{ border: 0, minHeight: "300px" }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Localisation - وادي زم"
        aria-label="Carte Google Maps - Oued Zem"
      />
    </div>
  );
}
