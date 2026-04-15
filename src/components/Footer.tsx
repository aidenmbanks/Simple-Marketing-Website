export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E5E7EB] py-12 mt-14">
      <div className="max-w-7xl mx-auto px-10 md:px-[60px]">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-[10px]">
            <div className="w-3 h-3 bg-brand-accent rounded-full" />
            <span className="font-bold text-lg text-brand-text-heading">Main Street Digital</span>
          </div>
          
          <div className="flex gap-8 text-sm text-brand-text-muted">
            <a href="#" className="hover:text-brand-text-main transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-text-main transition-colors">Terms of Service</a>
            <p>© 2024 Main Street Digital</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
