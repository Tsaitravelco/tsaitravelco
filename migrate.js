import fs from 'fs';
import path from 'path';

const mockupDir = 'artifacts/mockup-sandbox/src/components/mockups/tsai-travel';
const destPagesDir = 'artifacts/tsai-travel/src/pages';
const destComponentsDir = 'artifacts/tsai-travel/src/components';

if (!fs.existsSync(destPagesDir)) fs.mkdirSync(destPagesDir, { recursive: true });
if (!fs.existsSync(destComponentsDir)) fs.mkdirSync(destComponentsDir, { recursive: true });

function processFile(filename, destName, isLayout = false) {
  let content = fs.readFileSync(path.join(mockupDir, filename), 'utf-8');

  // Replace /__mockup/images/ with /images/
  content = content.replace(/\/__mockup\/images\//g, '/images/');

  if (!isLayout) {
    // Replace import { AppLayout } from "./_shared/AppLayout";
    content = content.replace(/import \{ AppLayout \} from "\.\/_shared\/AppLayout";/g, 'import { AppLayout } from "@/components/AppLayout";');
    
    // Remove active="..." prop from <AppLayout>
    content = content.replace(/<AppLayout active="[^"]*">/g, '<AppLayout>');
    
    // Replace <a href="#contact" with <Link to="/contact"
    // We need to also import Link if it's not imported.
    content = content.replace(/<a href="#contact"/g, '<Link to="/contact"');
    content = content.replace(/<a href="#packages"/g, '<Link to="/packages"');
    
    // Add Link import if needed
    if (content.includes('<Link') && !content.includes('from "wouter"')) {
      content = content.replace(/(import .* from "react";)/, '$1\nimport { Link } from "wouter";');
      if (!content.includes('import { Link } from "wouter";')) {
         content = 'import { Link } from "wouter";\n' + content;
      }
    }
    
    // Export default function ...
    // e.g., export function Home() -> export default function HomePage()
    content = content.replace(/export function Home\(\)/, 'export default function HomePage()');
    content = content.replace(/export function About\(\)/, 'export default function AboutPage()');
    content = content.replace(/export function Gallery\(\)/, 'export default function GalleryPage()');
    content = content.replace(/export function Packages\(\)/, 'export default function PackagesPage()');
    content = content.replace(/export function FAQ\(\)/, 'export default function FAQPage()');
    content = content.replace(/export function Contact\(\)/, 'export default function ContactPage()');
    
    // Fix unsplash URLs in Home.tsx
    if (destName === 'home.tsx') {
      content = content.replace(
        /"https:\/\/images\.unsplash\.com\/photo-1516426122078-c23e76319801\?.*?"/g,
        '"/images/tsai-africa.jpg"'
      );
      content = content.replace(
        /"https:\/\/images\.unsplash\.com\/photo-1528181304800-259b08848526\?.*?"/g,
        '"/images/tsai-asia.jpg"'
      );
      content = content.replace(
        /"https:\/\/images\.unsplash\.com\/photo-1502602898657-3e91760cbb34\?.*?"/g,
        '"/images/tsai-europe.jpg"'
      );
      content = content.replace(
        /"https:\/\/images\.unsplash\.com\/photo-1500534623283-312aade485b7\?.*?"/g,
        '"/images/tsai-north-america.jpg"'
      );
      content = content.replace(/regions\[1\]\.image/g, '"/images/tsai-asia.jpg"');
      content = content.replace(/regions\[2\]\.image/g, '"/images/tsai-europe.jpg"');
    }
  }

  // Need to fix closing </a> to </Link> for internal links (contact, packages)
  // Simple regex for our specific cases:
  // We replaced <a href="#contact"... with <Link to="/contact"... 
  // We also need to change the closing </a>.
  // Actually, we can just change them via regex:
  // <a href="#([^"]+)"(.*?)>(.*?)<\/a> -> <Link to="/$1"$2>$3</Link>
  // Wait, let's just do it manually for safety or carefully.
  content = content.replace(/<a href="#([^"]+)"([^>]*)>([\s\S]*?)<\/a>/g, '<Link to="/$1"$2>$3</Link>');

  fs.writeFileSync(path.join(isLayout ? destComponentsDir : destPagesDir, destName), content);
}

processFile('Home.tsx', 'home.tsx');
processFile('About.tsx', 'about.tsx');
processFile('Gallery.tsx', 'gallery.tsx');
processFile('Packages.tsx', 'packages.tsx');
processFile('FAQ.tsx', 'faq.tsx');
processFile('Contact.tsx', 'contact.tsx');
