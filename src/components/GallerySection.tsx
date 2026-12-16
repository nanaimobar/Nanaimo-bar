import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import { Expand, ImagePlus, Trees, X } from 'lucide-react';
import {
  NANAIMO_NEIGHBORHOODS,
  type GalleryProject,
  type ProjectCategory,
  type ServiceId,
} from '../data/landscapingData';

interface GallerySectionProps {
  projects: GalleryProject[];
  onAddProject: (project: GalleryProject) => void;
  onBookSimilar: (serviceId: ServiceId) => void;
}

const CATEGORY_TO_SERVICE_FALLBACK: ('All Projects' | ProjectCategory)[] = ['All Projects'];

const CATEGORY_TO_SERVICE: Record<ProjectCategory, ServiceId> = {
  'Rock & Gravel': 'rock-gravel',
  Fencing: 'fence-installation',
  'Garden Beds': 'garden-beds',
  'Lawn & Cleanup': 'lawn-pruning',
};

function ProjectCardImage({ src, alt, title }: { src: string; alt: string; title: string }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1A3E24]/10 via-[#FAFBF9] to-[#432818]/10 p-6 text-center">
        <Trees className="h-8 w-8 text-[#1A3E24]" />
        <span className="font-display text-sm font-semibold text-[#1A3E24]">{title}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
    />
  );
}

export function GallerySection({ projects, onAddProject, onBookSimilar }: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'All Projects' | ProjectCategory>('All Projects');
  const [selectedProject, setSelectedProject] = useState<GalleryProject | null>(null);
  const [showAddModal, setShowAddModal] = useState(false);

  // Add project form state
  const [newTitle, setNewTitle] = useState('');
  const [newNeighborhood, setNewNeighborhood] = useState<string>(NANAIMO_NEIGHBORHOODS[0]);
  const [newCategory, setNewCategory] = useState<ProjectCategory>('Rock & Gravel');
  const [newSeason, setNewSeason] = useState('Winter 2026');
  const [newImageUrl, setNewImageUrl] = useState('');
  const [newSummary, setNewSummary] = useState('');
  const [newMaterials, setNewMaterials] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
        setShowAddModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const availableCategories: ('All Projects' | ProjectCategory)[] = [
    ...CATEGORY_TO_SERVICE_FALLBACK,
    ...Array.from(new Set(projects.map((p) => p.category))),
  ];

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const maxWidth = 1000;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          setNewImageUrl(canvas.toDataURL('image/jpeg', 0.82));
          setFormError('');
        }
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleCreateProject = (e: FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newSummary.trim()) {
      setFormError('Please enter both a project title and a brief scope summary.');
      return;
    }
    if (!newImageUrl.trim()) {
      setFormError('Please upload a project photo or paste an image path.');
      return;
    }

    const created: GalleryProject = {
      id: `proj-custom-${Date.now()}`,
      title: newTitle.trim(),
      neighborhood: newNeighborhood,
      category: newCategory,
      season: newSeason.trim() || '2026',
      imageUrl: newImageUrl.trim(),
      summary: newSummary.trim(),
      materials: newMaterials
        .split(',')
        .map((m) => m.trim())
        .filter(Boolean),
      serviceId: CATEGORY_TO_SERVICE[newCategory],
      isUserAdded: true,
    };

    onAddProject(created);
    setNewTitle('');
    setNewImageUrl('');
    setNewSummary('');
    setNewMaterials('');
    setFormError('');
    setShowAddModal(false);
    setActiveCategory('All Projects');
  };

  return (
    <section id="projects" className="border-b border-[#1A3E24]/10 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="text-xs font-semibold tracking-wider text-[#432818]/75">
              Past Projects Photo Gallery
            </p>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1A3E24] sm:text-4xl text-balance">
              Recent yards transformed across Nanaimo and Mid-Island.
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setShowAddModal(true)}
            className="inline-flex items-center gap-2 self-start rounded-lg border border-[#432818]/20 bg-[#FAFBF9] px-4 py-2.5 text-xs font-semibold text-[#432818] transition-colors hover:border-[#1A3E24]/40 hover:text-[#1A3E24] whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24]"
          >
            <ImagePlus className="h-4 w-4" />
            <span>Add Project Photo</span>
          </button>
        </div>

        {/* Interactive Segmented Category Filter */}
        <div className="mt-8 flex flex-wrap items-center gap-1.5 rounded-lg bg-[#FAFBF9] p-1.5 border border-[#432818]/10 w-fit">
          {availableCategories.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24] ${
                  active
                    ? 'bg-[#1A3E24] text-white'
                    : 'text-[#432818]/80 hover:bg-white hover:text-[#1A3E24]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Balanced Gallery Grid */}
        <div
          className={`mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 ${
            filteredProjects.length >= 3 ? 'lg:grid-cols-3' : ''
          }`}
        >
          {filteredProjects.map((project) => {
            return (
              <article
                key={project.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-[#432818]/14 bg-[#FAFBF9] transition-colors hover:border-[#1A3E24]/40"
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`Inspect project photo: ${project.title}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#1A3E24]/5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A3E24]"
                >
                  <ProjectCardImage
                    src={project.imageUrl}
                    alt={`${project.title} in ${project.neighborhood}`}
                    title={project.title}
                  />
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-black/70 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur-xs opacity-90 group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" />
                    <span>View Details</span>
                  </span>
                </button>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    {/* Clean Unboxed Metadata — Zero Pills */}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#432818]/75">
                      <span>{project.neighborhood}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.season}</span>
                    </div>

                    <h3 className="mt-2 font-display text-lg font-bold text-[#1A3E24]">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#432818]/80 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between border-t border-[#432818]/10 pt-3.5">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-semibold text-[#1A3E24] hover:underline hover:underline-offset-4 cursor-pointer"
                    >
                      Scope &amp; Materials
                    </button>
                    <button
                      type="button"
                      onClick={() => onBookSimilar(project.serviceId)}
                      className="text-xs font-semibold text-[#432818] hover:text-[#1A3E24] hover:underline hover:underline-offset-4 cursor-pointer"
                    >
                      Quote Similar Work
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Lightbox Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#432818]/20 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-black/70 text-white hover:bg-black cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#1A3E24]/5">
              <ProjectCardImage
                src={selectedProject.imageUrl}
                alt={selectedProject.title}
                title={selectedProject.title}
              />
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#432818]/75">
                <span>{selectedProject.neighborhood}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.category}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedProject.season}</span>
              </div>

              <h3 id="lightbox-title" className="mt-2 font-display text-2xl font-bold text-[#1A3E24]">
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#432818]/85 sm:text-base">
                {selectedProject.summary}
              </p>

              {selectedProject.materials.length > 0 && (
                <div className="mt-6 border-t border-[#432818]/10 pt-5">
                  <p className="text-xs font-semibold text-[#1A3E24]">
                    Materials &amp; Scope Installed
                  </p>
                  <p className="mt-2 text-sm text-[#432818]/85">
                    {selectedProject.materials.join('  ·  ')}
                  </p>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3 border-t border-[#432818]/10 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="rounded-lg border border-[#432818]/20 px-4 py-2.5 text-xs font-semibold text-[#432818] hover:bg-[#FAFBF9] cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const svc = selectedProject.serviceId;
                    setSelectedProject(null);
                    onBookSimilar(svc);
                  }}
                  className="rounded-lg bg-[#1A3E24] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#132E1B] cursor-pointer"
                >
                  Request Estimate Quote
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Owner Add Project Photo Modal */}
      {showAddModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="add-project-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-xs"
          onClick={() => setShowAddModal(false)}
        >
          <div
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-xl border border-[#432818]/20 bg-white p-6 shadow-xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#432818]/10 pb-4">
              <div>
                <h3 id="add-project-title" className="font-display text-xl font-bold text-[#1A3E24]">
                  Add Past Project to Gallery
                </h3>
                <p className="mt-0.5 text-xs text-[#432818]/75">
                  Saved locally in your browser gallery for instant showcase updates.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                aria-label="Close modal"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#432818]/15 text-[#432818] hover:bg-[#FAFBF9] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCreateProject} className="mt-5 space-y-4">
              {formError && (
                <div className="rounded-lg border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800">
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="proj-title" className="block text-xs font-semibold text-[#1A3E24]">
                  Project Title
                </label>
                <input
                  id="proj-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Nanoose Bay Gravel Courtyard & Cedar Gate"
                  className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="proj-neighborhood" className="block text-xs font-semibold text-[#1A3E24]">
                    Neighborhood
                  </label>
                  <select
                    id="proj-neighborhood"
                    value={newNeighborhood}
                    onChange={(e) => setNewNeighborhood(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                  >
                    {NANAIMO_NEIGHBORHOODS.map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="proj-category" className="block text-xs font-semibold text-[#1A3E24]">
                    Project Category
                  </label>
                  <select
                    id="proj-category"
                    value={newCategory}
                    onChange={(e) => setNewCategory(e.target.value as ProjectCategory)}
                    className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                  >
                    <option value="Rock & Gravel">Rock &amp; Gravel</option>
                    <option value="Fencing">Fencing</option>
                    <option value="Garden Beds">Garden Beds</option>
                    <option value="Lawn & Cleanup">Lawn &amp; Cleanup</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="proj-season" className="block text-xs font-semibold text-[#1A3E24]">
                    Completion Season
                  </label>
                  <input
                    id="proj-season"
                    type="text"
                    value={newSeason}
                    onChange={(e) => setNewSeason(e.target.value)}
                    placeholder="Autumn 2026"
                    className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="proj-file" className="block text-xs font-semibold text-[#1A3E24]">
                    Upload Project Photo
                  </label>
                  <input
                    id="proj-file"
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="mt-1.5 block w-full text-xs text-[#432818] file:mr-3 file:rounded-md file:border file:border-[#1A3E24]/20 file:bg-[#FAFBF9] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#1A3E24] hover:file:bg-[#1A3E24]/5 cursor-pointer"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="proj-url" className="block text-xs font-semibold text-[#1A3E24]">
                  Or Photo URL
                </label>
                <input
                  id="proj-url"
                  type="text"
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="Uploaded photo appears automatically or paste path"
                  className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="proj-summary" className="block text-xs font-semibold text-[#1A3E24]">
                  Project Scope Summary
                </label>
                <textarea
                  id="proj-summary"
                  rows={3}
                  value={newSummary}
                  onChange={(e) => setNewSummary(e.target.value)}
                  placeholder="Describe the before condition, installation layers, and finished result..."
                  className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="proj-materials" className="block text-xs font-semibold text-[#1A3E24]">
                  Materials Used (comma-separated, optional)
                </label>
                <input
                  id="proj-materials"
                  type="text"
                  value={newMaterials}
                  onChange={(e) => setNewMaterials(e.target.value)}
                  placeholder="Washed river rock, Western red cedar, Steel edging"
                  className="mt-1.5 w-full rounded-lg border border-[#432818]/20 bg-[#FAFBF9] px-3.5 py-2.5 text-sm text-[#1A261D] focus:border-[#1A3E24] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 border-t border-[#432818]/10 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="rounded-lg border border-[#432818]/20 px-4 py-2.5 text-xs font-semibold text-[#432818] hover:bg-[#FAFBF9] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#1A3E24] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#132E1B] cursor-pointer"
                >
                  Save to Gallery
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </section>
  );
}
