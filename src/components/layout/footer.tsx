import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const footerLinks = {
  Company: ['About Us', 'Careers', 'Press', 'Affiliates'],
  Support: ['Contact Us', 'FAQ', 'Shipping & Returns', 'Size Guide'],
  Legal: ['Privacy Policy', 'Terms of Service', 'Cookie Policy'],
};

export default function Footer() {
  return (
    <footer className="bg-secondary/50 dark:bg-card">
      <div className="container max-w-screen-2xl py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
          <div className="col-span-2 md:col-span-2">
            <h3 className="text-lg font-semibold tracking-wider">
              Stay Connected
            </h3>
            <p className="mt-4 text-muted-foreground">
              Receive updates on new arrivals, special offers, and our design
              philosophy.
            </p>
            <form className="mt-4 flex w-full max-w-sm items-center space-x-2">
              <Input
                type="email"
                placeholder="Enter your email"
                className="bg-background"
              />
              <Button type="submit" variant="outline" className="bg-background hover:bg-muted">
                Subscribe
              </Button>
            </form>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="text-sm font-semibold tracking-wider uppercase text-muted-foreground">
                {title}
              </h3>
              <ul className="mt-4 space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-base text-foreground/80 hover:text-foreground"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t pt-8 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Absheree. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
