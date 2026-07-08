import { useState, useEffect } from 'react';
import ScrollReveal from '../components/ui/ScrollReveal';
import { FileText, Download, FolderOpen, ExternalLink } from 'lucide-react';

interface ResourceFile {
  name: string;
  size: string;
  ext: string;
}

interface Category {
  key: string;
  label: string;
  files: ResourceFile[];
}

const CATEGORY_ICONS: Record<string, string> = {
  pdf: '📄',
  doc: '📝',
  docx: '📝',
  xls: '📊',
  xlsx: '📊',
  ppt: '📽️',
  pptx: '📽️',
  zip: '📦',
  txt: '📃',
  png: '🖼️',
  jpg: '🖼️',
  jpeg: '🖼️',
  mp4: '🎬',
  tif: '🗺️',
  tiff: '🗺️',
  shp: '🗺️',
};

export default function Resources() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [activeTab, setActiveTab] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/resources')
      .then((res) => res.json())
      .then((data: Category[]) => {
        setCategories(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const active = categories[activeTab];

  function getDownloadUrl(categoryKey: string, filename: string) {
    return `/resources/${categoryKey}/${filename}`;
  }

  return (
    <div className="pt-24 pb-16">
      {/* Hero banner */}
      <section className="bg-gradient-to-br from-primary to-secondary py-20 md:py-28">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <ScrollReveal>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/20 bg-white/10 mb-8">
              <span className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-white font-heading font-semibold text-sm tracking-wide">
                Resources
              </span>
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight mb-6">
              Reports, Studies, and Strategies on Land
              Degradation Neutrality (LDN) in Benin
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Description */}
      <section className="py-12 md:py-16 bg-ivory">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <ScrollReveal>
            <div className="bg-white rounded-2xl border border-border/50 shadow-sm overflow-hidden">
              <div className="px-6 sm:px-10 pt-8 pb-8">
                <p className="text-brown-light text-sm sm:text-base leading-relaxed">
                  Access reports, studies, strategic documents, and knowledge
                  resources related to Land Degradation Neutrality (LDN) in Benin.
                  Download documents to deepen your understanding of land
                  degradation, sustainable land management, ecosystem restoration,
                  and national efforts to achieve LDN.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Tabs + Files */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="w-8 h-8 border-3 border-primary/20 border-t-primary rounded-full animate-spin" />
            </div>
          ) : (
            <ScrollReveal>
              {/* Category tabs */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 mb-10">
                {categories.map((cat, i) => {
                  const count = cat.files.length;
                  return (
                    <button
                      key={cat.key}
                      onClick={() => setActiveTab(i)}
                      className={`px-4 py-2.5 rounded-lg font-body text-sm font-medium transition-all duration-200 ${
                        activeTab === i
                          ? 'bg-primary text-white shadow-sm'
                          : 'bg-ivory text-brown-light hover:text-brown hover:bg-ivory-dark border border-border/50'
                      }`}
                    >
                      {cat.label}
                      <span
                        className={`ml-2 text-xs px-1.5 py-0.5 rounded-full ${
                          activeTab === i
                            ? 'bg-white/20 text-white'
                            : 'bg-border/40 text-brown-light'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* File list */}
              {active && active.files.length > 0 ? (
                <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
                  {active.files.map((file) => (
                    <div
                      key={file.name}
                      className="flex items-center justify-between gap-4 bg-ivory rounded-xl border border-border/50 p-4 sm:p-5 hover:border-primary/30 hover:shadow-sm transition-all duration-200"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="shrink-0 text-2xl">
                          {CATEGORY_ICONS[file.ext] || '📄'}
                        </span>
                        <div className="min-w-0">
                          <p className="font-body font-medium text-sm text-brown truncate">
                            {file.name}
                          </p>
                          <p className="text-xs text-gray mt-0.5">
                            {file.ext.toUpperCase()} · {file.size}
                          </p>
                        </div>
                      </div>
                      <a
                        href={getDownloadUrl(active.key, file.name)}
                        download
                        className="shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-white text-sm font-body font-medium hover:bg-primary/90 transition-colors"
                      >
                        <Download className="w-4 h-4" />
                        <span className="hidden sm:inline">Download</span>
                      </a>
                    </div>
                  ))}
                </div>
              ) : active ? (
                <div className="text-center py-16">
                  <FolderOpen className="w-12 h-12 mx-auto text-border mb-4" />
                  <p className="text-brown-light font-body text-sm">
                    No resources in this category yet.
                  </p>
                </div>
              ) : null}
            </ScrollReveal>
          )}
        </div>
      </section>
    </div>
  );
}