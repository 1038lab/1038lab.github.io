(() => {
  const $ = id => document.getElementById(id);
  const format = new Intl.NumberFormat('en-US');

  const categories = {
    image: 'Image',
    video: 'Video',
    vision: 'Vision & language',
    audio: 'Audio',
    workflow: 'Workflow & tools',
    other: 'Other'
  };

  const categoryGroups = {
    image: ['ComfyUI-RMBG', 'ComfyUI-OmniGen', 'ComfyUI-MiniMax-Remover', 'ComfyUI-Mosaic', 'ComfyUI-LBM', 'ComfyUI-ReduxFineTune', 'ComfyUI-Lotus-2', 'ComfyUI-Depth-Anything-3', 'ComfyUI-Pollinations', 'ComfyUI-Character-Studio'],
    video: ['ComfyUI-Open-H3-Regenerate-2K', 'ComfyUI-M2MR', 'ComfyUI-FlashVSR', 'ComfyUI-SteadyDancer', 'ComfyUI-GNM'],
    vision: ['ComfyUI-QwenVL', 'ComfyUI-JoyCaption', 'ComfyUI-MiniCPM', 'ComfyUI-Blip', 'ComfyUI-Youtu-VL', 'ComfyUI-DeepSeek-OCR', 'ComfyUI-Hy-MT2'],
    audio: ['ComfyUI-QwenASR'],
    workflow: ['ComfyHub-Bridge', 'ComfyUI-MiniMax-H3-Promptor', 'Agnes-AI', 'ComfyUI-Agnes-AI', 'ComfyUI-nunchaku', 'ComfyUI-NodeAlign', 'ComfyUI-API-Manager', 'Gemini-APPs', 'Safetensors-Converter', 'ComfyUI-PromptManager', 'ComfyUI-WildPromptor']
  };
  const categoryMap = new Map(Object.entries(categoryGroups).flatMap(([key, names]) => names.map(name => [name, key])));

  const images = {
    'ComfyUI-RMBG': 'rmbg-portrait',
    'ComfyUI-QwenVL': 'qwenvl',
    'ComfyUI-JoyCaption': 'joycaption',
    'ComfyUI-OmniGen': 'omnigen-cafe',
    'ComfyUI-LBM': 'lbm',
    'ComfyUI-MiniCPM': 'minicpm',
    'ComfyUI-Blip': 'blip',
    'ComfyUI-Depth-Anything-3': 'depth',
    'ComfyUI-Lotus-2': 'lotus',
    'ComfyUI-MiniMax-Remover': 'remover',
    'ComfyUI-ReduxFineTune': 'redux',
    'Agnes-AI': 'agnes',
    'ComfyUI-Agnes-AI': 'agnes-comfy',
    'ComfyUI-Pollinations': 'pollinations',
    'ComfyUI-Youtu-VL': 'youtu',
    'ComfyUI-nunchaku': 'nunchaku',
    'Gemini-APPs': 'gemini',
    'ComfyUI-Mosaic': 'mosaic'
  };

  const screenshots = {
    'ComfyUI-QwenTTS': 'qwenaudio',
    'ComfyUI-MiniMax-H3-Promptor': 'h3',
    'ComfyUI-QwenASR': 'qwenasr',
    'ComfyUI-FireRedTTS': 'firered',
    'ComfyUI-KokoroTTS': 'kokoro',
    'ComfyUI-EdgeTTS': 'edge',
    'ComfyUI-MegaTTS': 'mega',
    'ComfyUI-NodeAlign': 'nodealign',
    'ComfyUI-Open-H3-Regenerate-2K': 'open-h3',
    'ComfyUI-SparkTTS': 'spark',
    'ComfyUI-VoxCPMTTS': 'voxcpm',
    'ComfyUI-WildPromptor': 'wildpromptor'
  };

  const summaries = {
    'ComfyUI-RMBG': 'Separate subjects from their backgrounds, including fine details like hair, glass, and fur. Works with both images and video.',
    'ComfyUI-QwenVL': 'Describe images, analyze video, and generate text using Qwen vision-language models.',
    'ComfyUI-JoyCaption': 'Write detailed, stylized captions for individual images or entire collections.',
    'ComfyUI-OmniGen': 'Create images from text and edit existing pictures within a single ComfyUI workflow.',
    'ComfyUI-LBM': 'Change the lighting of an image with Latent Bridge Matching.',
    'ComfyUI-MiniCPM': 'Analyze images and write captions with MiniCPM vision-language models.',
    'ComfyUI-Blip': 'Fast image captioning on both CPU and GPU.',
    'ComfyUI-Depth-Anything-3': 'Estimate depth in images and video with Depth Anything 3.',
    'ComfyUI-Lotus-2': 'Generate depth maps and surface normals from a single image.',
    'ComfyUI-MiniMax-Remover': 'Remove unwanted objects from images.',
    'ComfyUI-ReduxFineTune': 'Transfer and combine visual styles with Flux Redux.',
    'Agnes-AI': 'Generate text, images, and video from the command line.',
    'ComfyUI-Agnes-AI': 'Create images and videos in ComfyUI without a local GPU.',
    'ComfyUI-Pollinations': 'Generate images through the Pollinations API.',
    'ComfyUI-Youtu-VL': 'Visual understanding with Youtu-VL.',
    'ComfyUI-nunchaku': 'Use Nunchaku models in ComfyUI.',
    'Gemini-APPs': 'A collection of applications built with the Gemini API.',
    'ComfyUI-Mosaic': 'Mosaic effects for images in ComfyUI.',
    'ComfyUI-QwenTTS': 'Generate speech, clone voices, and design new voices.',
    'ComfyUI-MiniMax-H3-Promptor': 'Write cinematic prompts for MiniMax H3 video generation.',
    'ComfyUI-QwenASR': 'Transcribe speech locally, with optional timestamps.',
    'ComfyUI-FireRedTTS': 'Create expressive, multi-speaker dialogue.',
    'ComfyUI-KokoroTTS': 'Text-to-speech with multiple voices and languages.',
    'ComfyUI-EdgeTTS': 'Multilingual text-to-speech using Microsoft Edge.',
    'ComfyUI-MegaTTS': 'Chinese and English speech synthesis and voice cloning.',
    'ComfyUI-NodeAlign': 'Align and distribute nodes across a ComfyUI graph.',
    'ComfyUI-Open-H3-Regenerate-2K': 'Upscale MiniMax H3 video to 2K.',
    'ComfyUI-SparkTTS': 'Natural speech synthesis with SparkTTS.',
    'ComfyUI-VoxCPMTTS': 'Speech generation and voice cloning with VoxCPM.',
    'ComfyUI-WildPromptor': 'Create, organize, and manage prompts.'
  };

  const featuredNames = ['ComfyUI-RMBG', 'ComfyUI-QwenVL', 'ComfyUI-JoyCaption', 'ComfyUI-OmniGen'];
  const pageSize = 9;
  let projects = [];
  let display = {};
  let currentCategory = 'all';
  let limit = pageSize;

  const themeSelect = $('theme');
  themeSelect.value = document.documentElement.dataset.theme || 'dark';
  themeSelect.addEventListener('change', () => {
    const theme = themeSelect.value;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('1038lab-v4-theme', theme);
    } catch (error) {}
  });
  $('year').textContent = `© ${new Date().getFullYear()} 1038lab`;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = text;
    return node;
  }

  function safeUrl(value) {
    try {
      const url = new URL(value);
      return ['https:', 'http:'].includes(url.protocol) ? url.href : null;
    } catch (error) {
      return null;
    }
  }

  function link(text, url, className) {
    const href = safeUrl(url);
    const node = el(href ? 'a' : 'span', className, text);
    if (href) node.href = href;
    return node;
  }

  function plainText(value) {
    return String(value || '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/\*\*|__|`/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function getCategory(repo) {
    if (categoryMap.has(repo.name)) return categoryMap.get(repo.name);
    if (repo.category === 'audio') return 'audio';
    if (repo.category === 'image') return 'image';
    if (repo.category === 'web') return 'workflow';
    return 'other';
  }

  function shortName(name) {
    return name === 'ComfyUI-Agnes-AI' ? name : name.replace(/^ComfyUI-/, '');
  }

  function picture(repo, eager = false) {
    const visual = images[repo.name];
    const key = visual || screenshots[repo.name];
    const anchor = link('', repo.url, `picture${visual ? '' : ' screenshot'}`);
    anchor.setAttribute('aria-label', `View ${repo.name} on GitHub`);
    const img = el('img');
    img.src = `assets/${key}.webp`;
    img.alt = `${repo.name} ${visual ? 'example' : 'interface'}`;
    img.loading = eager ? 'eager' : 'lazy';
    img.decoding = 'async';
    anchor.append(img);
    return anchor;
  }

  function links(repo) {
    const group = el('div', 'project-links');
    const source = link('GitHub ↗', repo.url);
    source.setAttribute('aria-label', `${repo.name} on GitHub`);
    group.append(source);
    if (repo.has_pages && repo.pages_url) {
      const demo = link('Demo ↗', repo.pages_url);
      demo.setAttribute('aria-label', `${repo.name} demo`);
      group.append(demo);
    }
    return group;
  }

  function metadata(repo) {
    const parts = [categories[repo.category]];
    if (display.showStarCount !== false) parts.push(`${format.format(repo.stars)} ${repo.stars === 1 ? 'star' : 'stars'}`);
    return el('p', 'metadata', parts.join('  ·  '));
  }

  function renderSelected() {
    const featured = featuredNames.map(name => projects.find(p => p.name === name)).filter(Boolean);
    const fragment = document.createDocumentFragment();
    featured.forEach(repo => {
      const article = el('article', 'story');
      const media = el('div', 'story-media');
      media.append(picture(repo));
      if (repo.name === 'ComfyUI-RMBG') {
        const secondary = picture(repo);
        secondary.classList.add('story-secondary');
        const img = secondary.querySelector('img');
        img.src = 'assets/rmbg-football.webp';
        img.alt = 'Another ComfyUI-RMBG background removal example';
        media.classList.add('paired');
        media.append(secondary);
      }
      const copy = el('div', 'story-copy');
      copy.append(metadata(repo));
      const title = el('h3');
      title.append(link(shortName(repo.name), repo.url));
      copy.append(title, el('p', 'story-description', repo.summary), links(repo));
      article.append(media, copy);
      fragment.append(article);
    });
    $('stories').replaceChildren(fragment);
    $('selected').hidden = featured.length === 0;
  }

  function renderCategories() {
    const container = $('category-filters');
    const entries = [['all', 'All'], ...Object.entries(categories).filter(([key]) => projects.some(p => p.category === key))];
    entries.forEach(([key, label]) => {
      const button = el('button', '', label);
      button.type = 'button';
      button.dataset.category = key;
      button.setAttribute('aria-pressed', String(key === currentCategory));
      button.addEventListener('click', () => {
        currentCategory = key;
        limit = pageSize;
        container.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b === button)));
        renderProjects();
      });
      container.append(button);
    });
  }

  function renderProjects() {
    const query = $('search').value.trim().toLowerCase();
    const sort = $('sort').value;
    const filtered = projects.filter(repo => {
      const text = [repo.name, repo.description, repo.summary, ...repo.topics, categories[repo.category]].join(' ').toLowerCase();
      return (currentCategory === 'all' || repo.category === currentCategory) && text.includes(query);
    });
    filtered.sort((a, b) => sort === 'name' ? a.name.localeCompare(b.name) : (b[sort] - a[sort]) || a.name.localeCompare(b.name));

    const illustrated = filtered.filter(p => images[p.name] || screenshots[p.name]);
    const others = filtered.filter(p => !images[p.name] && !screenshots[p.name]);
    const gallery = document.createDocumentFragment();

    illustrated.slice(0, limit).forEach(repo => {
      const article = el('article', 'work');
      article.append(picture(repo));
      const copy = el('div', 'work-copy');
      copy.append(metadata(repo));
      const title = el('h3');
      title.append(link(shortName(repo.name), repo.url));
      copy.append(title);
      if (repo.summary) copy.append(el('p', 'description', repo.summary));
      if (repo.has_pages && repo.pages_url) {
        const demo = link('Open demo ↗', repo.pages_url, 'demo-link');
        demo.setAttribute('aria-label', `${repo.name} demo`);
        copy.append(demo);
      }
      article.append(copy);
      gallery.append(article);
    });
    $('gallery').replaceChildren(gallery);
    $('more-wrap').hidden = illustrated.length <= limit;

    const otherList = document.createDocumentFragment();
    others.forEach(repo => {
      const item = el('article', 'other-work');
      const title = el('h4');
      title.append(link(shortName(repo.name), repo.url));
      item.append(title);
      if (repo.summary) item.append(el('p', 'description', repo.summary));
      otherList.append(item);
    });
    $('other-list').replaceChildren(otherList);
    $('other-projects').hidden = others.length === 0;

    $('project-count').textContent = `${filtered.length} of ${projects.length} projects`;
    const message = $('message');
    message.replaceChildren();
    message.hidden = filtered.length !== 0;
    if (!filtered.length) {
      message.append(el('p', '', projects.length ? 'No projects match your search.' : 'No projects are available.'));
      if (projects.length) {
        const reset = el('button', 'text-link', 'Clear filters');
        reset.type = 'button';
        reset.addEventListener('click', () => {
          currentCategory = 'all';
          limit = pageSize;
          $('search').value = '';
          $('category-filters').querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.category === 'all')));
          renderProjects();
          $('search').focus();
        });
        message.append(reset);
      }
    }
  }

  async function getJson(url) {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to load ${url}: ${response.status}`);
    return response.json();
  }

  async function init() {
    try {
      const [data, config] = await Promise.all([
        getJson('../data/repositories.json'),
        getJson('../website-config.json')
      ]);
      if (!Array.isArray(data.repositories)) throw new Error('Invalid repository data');
      const settings = config.repositories || {};
      const hidden = new Set(settings.hiddenRepos || []);
      const filters = settings.filters || {};
      display = config.display || {};

      projects = data.repositories
        .filter(repo => !hidden.has(repo.name))
        .filter(repo => !(filters.hideForks && repo.fork))
        .filter(repo => !(filters.hideDotFiles && repo.name.startsWith('.')))
        .filter(repo => (repo.stars || 0) >= (filters.minimumStars || 0))
        .map(repo => {
          const description = plainText(repo.description);
          return {
            ...repo,
            description,
            summary: summaries[repo.name] || description,
            topics: Array.isArray(repo.topics) ? repo.topics : [],
            stars: Number(repo.stars) || 0,
            forks: Number(repo.forks) || 0,
            category: getCategory(repo)
          };
        });

      $('total-projects').textContent = format.format(projects.length);
      $('total-stars').textContent = format.format(projects.reduce((sum, p) => sum + p.stars, 0));
      $('stats').hidden = false;
      if (data.lastUpdated) {
        const date = new Date(data.lastUpdated);
        if (!Number.isNaN(date.getTime())) {
          $('last-updated').textContent = 'Projects updated ' + new Intl.DateTimeFormat('en-US', {
            year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC'
          }).format(date);
        }
      }

      renderSelected();
      renderCategories();
      renderProjects();
      ['search', 'sort'].forEach(id => {
        $(id).disabled = false;
        $(id).addEventListener(id === 'search' ? 'input' : 'change', () => {
          limit = pageSize;
          renderProjects();
        });
      });
      $('more').addEventListener('click', () => {
        const previous = $('gallery').children.length;
        limit += pageSize;
        renderProjects();
        const next = $('gallery').children[previous];
        if (next) next.querySelector('h3 a')?.focus({ preventScroll: true });
      });
    } catch (error) {
      console.error(error);
      $('project-count').textContent = '';
      $('message').replaceChildren(
        el('p', '', 'Unable to load projects. Reload the page or browse the repositories on GitHub.'),
        link('View GitHub repositories', 'https://github.com/1038lab?tab=repositories')
      );
      $('message').hidden = false;
    }
  }

  init();
})();
