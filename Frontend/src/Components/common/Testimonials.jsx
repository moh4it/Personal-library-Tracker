const Testimonials = () => {
  const testimonials = [
    { name: "Alice", text: "This library tracker changed how I manage my reading list!" },
    { name: "Bob", text: "Finally, a simple way to track my book progress and ratings." }
  ];

  return (
  
      <section className="py-16 px-12">
        <h2 className="text-center text-2xl font-bold mb-12">Trusted by Curators</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-8 border rounded-lg shadow-sm">
              <div className="text-yellow-500 mb-4">★★★★★</div>
              <p className="italic mb-6">"This tool respects the aesthetics of archiving. The clean interface allows me to focus."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-blue-800 text-white flex items-center justify-center">JC</div>
                <div>
                  <p className="font-bold text-sm">User Name</p>
                  <p className="text-xs text-gray-500">Job Title</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

  );
};
export default Testimonials;