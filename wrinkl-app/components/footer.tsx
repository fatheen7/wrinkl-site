export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground py-8 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <h3 className="font-bold text-lg mb-2">Wrinkl</h3>
          <p className="text-sm opacity-90">Instant Ironing, Delivered Fast</p>
        </div>
        <div className="text-center">
          <p className="text-sm font-semibold mb-1">Contact Us</p>
          <p className="text-sm opacity-90">wrinklcontact@gmail.com</p>
          <p className="text-sm opacity-90">+91 95667 66646</p>
        </div>
      </div>
    </footer>
  )
}
