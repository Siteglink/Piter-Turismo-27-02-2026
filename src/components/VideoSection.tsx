export default function VideoSection() {
  return (
    <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        <div className="relative rounded-3xl overflow-hidden shadow-2xl max-w-sm lg:max-w-md w-full">
          <video
            controls
            className="w-full h-auto"
            poster="https://i.ibb.co/Y7N0wLvs/Cpa-piter.webp"
            preload="metadata"
            aria-label="Vídeo institucional da Piter Turismo"
          >
            <source
              src="https://res.cloudinary.com/dlq4e05op/video/upload/v1770145931/V%C3%ADdeo_principal_dp3bnr.mp4"
              type="video/mp4"
            />
            Seu navegador não suporta vídeos HTML5.
          </video>
        </div>
      </div>
    </section>
  );
}
