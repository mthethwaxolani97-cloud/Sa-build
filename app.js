// ========== 1. SUPABASE CONFIG ==========

// REPLACE these two lines with your real values:
//   Settings → API → Project URL + anon public
const SUPABASE_URL = 'https://chqcmoqnbibqbnzjiyrr.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImNocWNtb3FuYmlicWJuemppeXJyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk5OTA0NTUsImV4cCI6MjA3NTU2NjQ1NX0.ltg_OAtFaQ5qo_taJ0e3Wc8edJf-XwdNfWrLLcGCBbU';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ========== 2. SHARED DATA: LOCATIONS, INDUSTRIES & MOCK PROFESSIONALS ==========

// Extended South African Locations (for dropdowns)
const saLocations = [
    "Johannesburg", "Pretoria", "Cape Town", "Durban", "Port Elizabeth", "Bloemfontein",
    "Pietermaritzburg", "East London", "Polokwane", "Nelspruit (Mbombela)", "Kimberley",
    "George", "Rustenburg", "Welkom", "Potchefstroom", "Stellenbosch", "Soweto",
    "Sandton", "Randburg", "Roodepoort", "Midrand", "Centurion", "Benoni", "Boksburg",
    "Gqeberha (PE)", "Paarl", "Mossel Bay", "Ballito", "Richards Bay", "Ermelo",
    // New locations requested
    "Middelburg", "Kempton Park", "Tembisa", "Brakpan", "Port Shepstone", "Upington", "Witbank"
];

// Industry Categories (for dropdown filter)
const saIndustries = [
    "General Building", "Plumbing", "Electrical", "Tiling & Flooring", 
    "Painting & Waterproofing", "Roofing", "Carpentry & Cabinetry", "HVAC / Aircon"
];

// Expanded Mock Data (Aligned descriptions and images for realism)
const allMockProfessionals = [
    // --- MIDDELBURG & KEMPTON PARK GROUP ---
    {
        id: 'mock-mid-builder-001', full_name: 'Mpumalanga Master Builders', is_business: true, main_service: 'General Building', city: 'Middelburg', province: 'Mpumalanga',
        bio: 'Middelburg\'s leading experts in residential and commercial construction. We manage projects from foundation to final roof installation, ensuring structural integrity and a smooth handover. **Call us for large-scale extensions!**',
        rating: 4.9, reviews_count: 38, profile_pic_url: 'https://picsum.photos/id/1014/100/100',
        portfolio_items: [{ title: 'Middelburg Home Extension', description: 'Full double-story home extension with brickwork and roofing. Completed in 12 weeks.', image_url: 'https://picsum.photos/id/1015/400/300' }, { title: 'Witbank School Refurbishment', description: 'Major interior and exterior refurbishment of a local school. Photo shows the team on site.', image_url: 'https://picsum.photos/id/21/400/300' }],
        mock_reviews: [{ customer: 'The Zwane Family', comment: 'Exceptional communication and high-quality brickwork. The site was kept immaculate.', rating: 5, time: '2 weeks ago', likes: 5, dislikes: 0 }],
    },
    {
        id: 'mock-mid-plumber-002', full_name: 'Highveld Plumbers Inc.', is_business: true, main_service: 'Plumbing', city: 'Middelburg', province: 'Mpumalanga',
        bio: '24/7 rapid response plumbing services across Mpumalanga. Specialising in solar geysers, leak detection, and new bathroom pipe installations. **Certified green plumbers.**',
        rating: 4.7, reviews_count: 55, profile_pic_url: 'https://picsum.photos/id/338/100/100',
        portfolio_items: [{ title: 'Large Geyser Replacement', description: 'Replaced a burst 250L geyser in an attic. Photo shows new installation and safety valves.', image_url: 'https://picsum.photos/id/160/400/300' }, { title: 'Solar Thermal Install', description: 'Installing solar heating panels on a Witbank residential roof site.', image_url: 'https://picsum.photos/id/188/400/300' }],
        mock_reviews: [{ customer: 'Andre K.', comment: 'Fixed the leak quickly and professionally. They clearly explained the problem.', rating: 5, time: '5 days ago', likes: 8, dislikes: 1 }, { customer: 'Nomusa D.', comment: 'Installed my new kitchen mixer tap perfectly.', rating: 4, time: '1 month ago', likes: 2, dislikes: 0 }],
    },
    {
        id: 'mock-kpt-electric-003', full_name: 'Kempton Electrical Services', is_business: true, main_service: 'Electrical', city: 'Kempton Park', province: 'Gauteng',
        bio: 'Certified master electricians covering the East Rand. From complex industrial wiring to simple residential faults. We prioritize safety and compliance. **Emergency service available.**',
        rating: 4.8, reviews_count: 42, profile_pic_url: 'https://picsum.photos/id/111/100/100',
        portfolio_items: [{ title: 'Industrial Circuit Upgrade', description: 'Photo shows certified circuit board upgrade for factory, compliant with SANS standards.', image_url: 'https://picsum.photos/id/162/400/300' }, { title: 'Warehouse LED Retrofit', description: 'Installation of high-efficiency LED lighting in a large warehouse.', image_url: 'https://picsum.photos/id/161/400/300' }],
        mock_reviews: [{ customer: 'East Rand Logistics', comment: 'Handled our massive power upgrade project efficiently. Highly recommended.', rating: 5, time: '3 weeks ago', likes: 12, dislikes: 0 }],
    },
    {
        id: 'mock-kpt-tiler-004', full_name: 'Airport Tiling Experts', is_business: true, main_service: 'Tiling & Flooring', city: 'Kempton Park', province: 'Gauteng',
        bio: 'Specialists in large format porcelain and marble tiling for upmarket Kempton homes and commercial spaces. Precision cutting and flawless finish guaranteed.',
        rating: 4.6, reviews_count: 65, profile_pic_url: 'https://picsum.photos/id/292/100/100',
        portfolio_items: [{ title: 'Luxury Bathroom Retile', description: 'Close-up of seamless large-format tiling project in a Kempton villa.', image_url: 'https://picsum.photos/id/10/400/300' }, { title: 'Commercial Kitchen Floor', description: 'Epoxy grouting and heavy-duty floor tiling for a fast-food franchise.', image_url: 'https://picsum.photos/id/40/400/300' }],
        mock_reviews: [{ customer: 'The Mthembu Trust', comment: 'Flawless job on 120sqm of marble. True craftsmen.', rating: 5, time: '1 month ago', likes: 7, dislikes: 1 }],
    },
    // New Pro: HVAC in Kempton Park
    {
        id: 'mock-kpt-hvac-005', full_name: 'East Rand Climate Solutions', is_business: true, main_service: 'HVAC / Aircon', city: 'Kempton Park', province: 'Gauteng',
        bio: 'Installation and maintenance of central air conditioning and ventilation systems for commercial buildings in the East Rand.',
        rating: 4.9, reviews_count: 22, profile_pic_url: 'https://picsum.photos/id/88/100/100',
        portfolio_items: [{ title: 'Server Room Cooling', description: 'Installed redundant cooling units for a data center near OR Tambo.', image_url: 'https://picsum.photos/id/150/400/300' }],
        mock_reviews: [{ customer: 'Data Corp', comment: 'Reliable and fast installation.', rating: 5, time: '2 months ago', likes: 5, dislikes: 0 }],
    },

    // --- JOHANNESBURG GROUP (Expanded) ---
    {
        id: 'mock-jhb-builder-006', full_name: 'Joburg BuildPro', is_business: true, main_service: 'General Building', city: 'Sandton', province: 'Gauteng',
        bio: 'Specialising in home remodels and new builds across Sandton and Midrand. We handle all planning and municipal submissions.',
        rating: 4.9, reviews_count: 85, profile_pic_url: 'https://picsum.photos/id/1014/100/100',
        portfolio_items: [{ title: 'Sandton Home Foundation', description: 'Setting out foundations for a new construction project, photo includes engineer on site.', image_url: 'https://picsum.photos/id/357/400/300' }, { title: 'Midrand Office Renovation', description: 'Interior demolition and structural changes for a tenant fit-out.', image_url: 'https://picsum.photos/id/1003/400/300' }],
        mock_reviews: [{ customer: 'Liam K.', comment: 'Exceeded expectations on the new patio extension. Highly reliable.', rating: 5, time: '1 month ago', likes: 10, dislikes: 0 }],
    },
    {
        id: 'mock-jhb-roofing-007', full_name: 'Gauteng Roofing Specialists', is_business: true, main_service: 'Roofing', city: 'Centurion', province: 'Gauteng',
        bio: 'Experts in tile, slate, and metal roofing installations and repairs. Fast leak detection and insurance claim friendly. **10-year guarantee.**',
        rating: 4.7, reviews_count: 60, profile_pic_url: 'https://picsum.photos/id/30/100/100',
        portfolio_items: [{ title: 'Centurion Roof Replacement', description: 'Full replacement of an old tiled roof with new slate tiles.', image_url: 'https://picsum.photos/id/29/400/300' }, { title: 'Industrial Roof Guttering', description: 'Installing seamless aluminium gutter systems on a warehouse.', image_url: 'https://picsum.photos/id/543/400/300' }],
        mock_reviews: [{ customer: 'Sam V.', comment: 'Repaired my persistent roof leak after three other companies failed. Excellent!', rating: 5, time: '2 days ago', likes: 15, dislikes: 0 }],
    },

    // --- CAPE TOWN GROUP (Expanded) ---
    {
        id: 'mock-ct-plumber-008', full_name: 'Cape Pipe Masters', is_business: true, main_service: 'Plumbing', city: 'Cape Town', province: 'Western Cape',
        bio: 'Experts in water-wise plumbing, geyser installation, and drain unblocking across the Cape Peninsula. Accredited and reliable.',
        rating: 4.5, reviews_count: 110, profile_pic_url: 'https://picsum.photos/id/1062/100/100',
        portfolio_items: [{ title: 'Emergency Pipe Repair', description: 'On-site team member fixing a leaking main pipe in Rondebosch.', image_url: 'https://picsum.photos/id/186/400/300' }, { title: 'Kitchen Fitment', description: 'Installing a complex kitchen sink and greywater system in a Paarl estate.', image_url: 'https://picsum.photos/id/188/400/300' }],
        mock_reviews: [
            { customer: 'Sarah B.', comment: 'Honest assessment and fair price for the geyser replacement. Highly recommend.', rating: 5, time: '1 day ago', likes: 20, dislikes: 2 },
            { customer: 'Palesa D.', comment: 'The team was tidy and efficient. Great job.', rating: 5, time: '1 month ago', likes: 10, dislikes: 1 },
        ]
    },
    {
        id: 'mock-ct-carpentry-009', full_name: 'Stellenbosch Custom Cabinets', is_business: true, main_service: 'Carpentry & Cabinetry', city: 'Stellenbosch', province: 'Western Cape',
        bio: 'Bespoke kitchen, wardrobe, and custom furniture design and installation. Serving the Winelands and Helderberg areas.',
        rating: 4.9, reviews_count: 75, profile_pic_url: 'https://picsum.photos/id/1025/100/100',
        portfolio_items: [{ title: 'Wine Cellar Cabinetry', description: 'Custom oak cabinetry installation in a private wine cellar.', image_url: 'https://picsum.photos/id/157/400/300' }, { title: 'Bedroom Built-in Wardrobes', description: 'Modern, handle-less built-in wardrobes.', image_url: 'https://picsum.photos/id/145/400/300' }],
        mock_reviews: [{ customer: 'The Morkel Estate', comment: 'The quality of the wood and finish is superb. True artistry.', rating: 5, time: '3 weeks ago', likes: 9, dislikes: 0 }],
    },
    // New Pro: Tiling in Cape Town
    {
        id: 'mock-ct-tiler-010', full_name: 'Mother City Tilers', is_business: true, main_service: 'Tiling & Flooring', city: 'Cape Town', province: 'Western Cape',
        bio: 'Specialising in large format tiling and vinyl flooring installation across the CBD and Northern Suburbs. Free quotations.',
        rating: 4.8, reviews_count: 45, profile_pic_url: 'https://picsum.photos/id/292/100/100',
        portfolio_items: [{ title: 'Pool Retiling', description: 'Retiling a swimming pool with mosaic tiles in Camps Bay.', image_url: 'https://picsum.photos/id/40/400/300' }],
        mock_reviews: [{ customer: 'John P.', comment: 'Great job on my kitchen floor.', rating: 5, time: '1 week ago', likes: 4, dislikes: 0 }],
    },
    
    // --- DURBAN GROUP (Expanded) ---
    {
        id: 'mock-dbn-painter-011', full_name: 'Coastal Colour Coatings', is_business: true, main_service: 'Painting & Waterproofing', city: 'Durban', province: 'KwaZulu-Natal',
        bio: 'Specialists in exterior waterproofing and painting for high-humidity coastal environments. Guaranteed against peeling and mould. We use Plascon approved products.',
        rating: 4.8, reviews_count: 65, profile_pic_url: 'https://picsum.photos/id/292/100/100',
        portfolio_items: [{ title: 'Roof Waterproofing', description: 'Team applying specialized membrane to a large flat roof in Ballito.', image_url: 'https://picsum.photos/id/433/400/300' }, { title: 'Apartment Complex Exterior', description: 'Full exterior repaint of a 5-story apartment complex near the beachfront.', image_url: 'https://picsum.photos/id/52/400/300' }],
        mock_reviews: [
            { customer: 'Ravi P.', comment: 'The waterproofing held up perfectly during the last storm. Excellent work!', rating: 5, time: '2 weeks ago', likes: 11, dislikes: 0 },
        ]
    },
    {
        id: 'mock-dbn-hvac-012', full_name: 'KZN Aircon Masters', is_business: true, main_service: 'HVAC / Aircon', city: 'Pietermaritzburg', province: 'KwaZulu-Natal',
        bio: 'Supply, installation, and repair of all commercial and residential air conditioning units. Keep cool in the KZN heat! **Accredited Daikin installers.**',
        rating: 4.6, reviews_count: 40, profile_pic_url: 'https://picsum.photos/id/88/100/100',
        portfolio_items: [{ title: 'Retail Store AC Installation', description: 'Installing multiple cassette units in a large retail space.', image_url: 'https://picsum.photos/id/150/400/300' }],
        mock_reviews: [{ customer: 'The Mall Management', comment: 'Efficient service and highly competitive prices for our large install.', rating: 5, time: '1 month ago', likes: 4, dislikes: 0 }],
    }
];

// Helper to find mock pros by city/service
function getMockPros(city, service) {
    let results = allMockProfessionals;
    const cityLower = city ? city.toLowerCase() : '';
    const serviceLower = service ? service.toLowerCase() : '';

    // 1. Filter by location (City or Province)
    if (cityLower) {
        results = results.filter(p => p.city.toLowerCase().includes(cityLower) || p.province.toLowerCase().includes(cityLower));
    }
    
    // Fallback logic for smaller towns to ensure coverage (based on nearest hub)
    if (results.length === 0 && cityLower) {
        if (["middelburg", "witbank", "ermelo"].some(c => cityLower.includes(c))) {
            results = allMockProfessionals.filter(p => p.city === "Middelburg");
        } else if (["kempton park", "tembisa", "brakpan"].some(c => cityLower.includes(c))) {
            results = allMockProfessionals.filter(p => p.city === "Kempton Park");
        } else if (["gqeberha", "port elizabeth"].some(c => cityLower.includes(c))) {
            // New fallback: Gqeberha/PE
             results = allMockProfessionals.filter(p => p.city === "Port Elizabeth");
        }
    }

    // 2. Filter by service/industry keyword
    if (serviceLower) {
        results = results.filter(p => 
            p.main_service.toLowerCase().includes(serviceLower) || 
            p.bio.toLowerCase().includes(serviceLower)
        );
    }
    
    // 3. Ensure a massive list (replication for demo "aliveness")
    const baseCount = results.length;
    let finalResults = [];

    // Feature: Increased replication factor for more professionals
    for(let i = 0; i < Math.max(1, Math.ceil(35 / baseCount)); i++) {
        finalResults = finalResults.concat(results.map(p => ({
            ...p, 
            id: `${p.id}-copy-${i}`, 
            // Feature: Add suffix to distinguish copies
            full_name: `${p.full_name} ${i > 0 ? `(Affiliate ${i})` : ''}`, 
            // Feature: Slightly vary rating
            rating: Math.min(5.0, p.rating + (i * 0.01) - 0.05), 
            reviews_count: p.reviews_count + (i * 5)
        })));
    }
    
    return finalResults.slice(0, 40); // Cap at 40
}


// ========== 3. SHARED: THEME & UTILS ==========

function setupThemeToggle(iconId) {
    const btn = document.getElementById('navDarkModeBtn');
    const icon = document.getElementById(iconId);
    if (!btn) return;

    const setIcon = (isDark) => {
        if (isDark) {
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
        } else {
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
        }
    };

    setIcon(document.documentElement.classList.contains('dark'));

    btn.addEventListener('click', () => {
        const isDark = document.documentElement.classList.toggle('dark');
        localStorage.setItem('saBuildTheme', isDark ? 'dark' : 'light');
        setIcon(isDark);
    });
}

// Feature 27: Utility to generate random colors for profile initials
function getInitialsColor(initial) {
    const colors = ['bg-red-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-purple-500', 'bg-pink-500'];
    const charCode = initial.charCodeAt(0) % colors.length;
    return colors[charCode];
}

// Feature 11: Helper function for visual star rendering
function renderStars(rating) {
    const fullStars = Math.floor(rating);
    return '⭐'.repeat(fullStars);
}

// FIX: Made calculatePayment a global function for use in the HTML oninput attributes
function calculatePayment() {
    const monthlyPayment = document.getElementById('monthlyPayment');
    const loan = parseFloat(document.getElementById('loanAmount').value);
    const rate = parseFloat(document.getElementById('interestRate').value) / 100 / 12; // Monthly rate
    const term = parseFloat(document.getElementById('loanTerm').value) * 12; // Monthly term
    
    if (loan > 0 && rate > 0 && term > 0) {
        // Calculate the monthly payment (M) using the formula: M = P [ i(1 + i)^n ] / [ (1 + i)^n – 1]
        const payment = loan * (rate * Math.pow(1 + rate, term)) / (Math.pow(1 + rate, term) - 1);
        // Feature: Display the calculated output
        monthlyPayment.textContent = `R ${payment.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
    } else {
        monthlyPayment.textContent = 'R 0.00';
    }
}

// ========== 4. PAGE ROUTER ==========

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('registrationModal')) {
    initLanding();
  } else if (document.getElementById('view-overview')) {
    initDashboard();
  }
});

// ========== 5. LANDING (index.html) ==========

function initLanding() {
  setupThemeToggle('navDarkModeIcon');

  // Populate location dropdown on landing page
  const searchLocationSelect = document.getElementById('landingSearchLocation');
  if (searchLocationSelect) {
      // Feature 4: Location Dropdown Sorting
      saLocations.sort().forEach(city => {
          const option = document.createElement('option');
          option.value = city;
          option.textContent = city;
          searchLocationSelect.appendChild(option);
      });
  }

  const modal = document.getElementById('registrationModal');
  const authBtn = document.getElementById('authButton');
  const signInBtnSmall = document.getElementById('signInBtn');
  const closeBtn = document.getElementById('closeAuthModalBtn');
  const regForm = document.getElementById('registrationForm');
  const loginForm = document.getElementById('signInForm');
  const switchSignup = document.getElementById('switchToSignUp');
  const switchSignin = document.getElementById('switchToSignIn');
  const roleCustomerBtn = document.getElementById('roleCustomer');
  const roleProviderBtn = document.getElementById('roleProvider');
  const providerFields = document.getElementById('providerFields');
  const landingSearchForm = document.getElementById('landingSearchForm');

  let currentRole = 'customer';

  // Modal open/close
  function openModal() {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
  function closeModal() {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
  authBtn?.addEventListener('click', openModal);
  signInBtnSmall?.addEventListener('click', openModal);
  closeBtn?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  // Tab switching (Sign Up/Sign In)
  switchSignup?.addEventListener('click', () => {
    regForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    switchSignup.classList.add('border-b-2', 'border-primary', 'text-primary');
    switchSignin.classList.remove('border-b-2', 'border-primary', 'text-primary');
    switchSignin.classList.add('text-gray-500');
  });
  switchSignin?.addEventListener('click', () => {
    regForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    switchSignin.classList.add('border-b-2', 'border-primary', 'text-primary');
    switchSignup.classList.remove('border-b-2', 'border-primary', 'text-primary');
    switchSignup.classList.add('text-gray-500');
  });

  // Role toggle
  function setRole(role) {
    currentRole = role;
    if (role === 'pro') {
      roleProviderBtn.classList.add('bg-primary', 'text-white');
      roleCustomerBtn.classList.remove('bg-primary', 'text-white');
      providerFields.classList.remove('hidden');
    } else {
      roleCustomerBtn.classList.add('bg-primary', 'text-white');
      roleProviderBtn.classList.remove('bg-primary', 'text-white');
      providerFields.classList.add('hidden');
    }
  }
  roleCustomerBtn?.addEventListener('click', () => setRole('customer'));
  roleProviderBtn?.addEventListener('click', () => setRole('pro'));
  setRole('customer');

  // FIX: Implemented Sign Up Logic
  regForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();
    const service = document.getElementById('regService').value.trim();

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          role: currentRole,
          main_service: currentRole === 'pro' ? service : null
        }
      }
    });

    if (error) {
      alert('Sign Up Error: ' + error.message);
    } else if (data.user) {
      alert('Registration successful! Please check your email to confirm your account (demo flow: now redirecting to dashboard).');
      window.location.href = 'Dashboard.html';
    } else {
        alert('A confirmation email has been sent. Please confirm your email to sign in.');
    }
  });

  // FIX: Implemented Sign In Logic
  loginForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      alert('Login Error: ' + error.message);
    } else {
      window.location.href = 'Dashboard.html';
    }
  });

  // Hero & sticky CTA shortcuts (unchanged logic)
  document.getElementById('ctaCustomer')?.addEventListener('click', openModal);
  document.getElementById('ctaProvider')?.addEventListener('click', () => {
      openModal();
      setRole('pro');
  });
  document.getElementById('mobilePostJobBtn')?.addEventListener('click', openModal);
  document.getElementById('mobileGetLeadsBtn')?.addEventListener('click', () => {
      openModal();
      setRole('pro');
  });


  // Landing page search (UX enhanced)
  landingSearchForm?.addEventListener('submit', async (e) => {
      e.preventDefault();
      const location = document.getElementById('landingSearchLocation').value.trim();
      const service = document.getElementById('landingSearchService').value.trim();
      
      let query = `Location: ${location || 'Anywhere'}`;
      if (service) query += `, Service: ${service}`;

      alert(`Demo Search Initiated: ${query}\n\nTo see detailed results, professional bios, and public reviews, please sign in to the Customer Dashboard.`);
  });

  // Feature 28: Initial calculation on page load
  calculatePayment(); 
}

// ========== 6. DASHBOARD (Dashboard.html) ==========

let currentUser = null;
let currentProfile = null;
let currentSearchCity = ''; // For retaining search state

async function initDashboard() {
  setupThemeToggle('navDarkModeIcon');

  // check auth
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) {
    window.location.href = 'index.html';
    return;
  }
  currentUser = data.user;

  await loadOrCreateProfile();
  setupTopBar();
  setupSideNav();
  setupWalletDemo();
  updateActivityFeed('Dashboard loaded successfully.'); // Feature 5: Initial activity feed update

  document.getElementById('backToSearchBtn').addEventListener('click', () => switchView('find-pros'));

  switchView('overview');
}

// create profile row if missing (unchanged logic)
async function loadOrCreateProfile() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', currentUser.id)
    .maybeSingle();

  if (data && !error) {
    currentProfile = data;
    return;
  }

  const meta = currentUser.user_metadata || {};
  const role = meta.role === 'pro' ? 'pro' : 'customer';
  const full_name = meta.full_name || currentUser.email;

  const { data: inserted, error: insErr } = await supabase
    .from('profiles')
    .insert({
      id: currentUser.id,
      role,
      full_name,
      main_service: meta.main_service || null,
      created_at: new Date().toISOString()
    })
    .select()
    .single();

  if (insErr) {
    console.error(insErr);
    alert('Could not create profile row. Check Supabase schema and policies.');
  } else {
    currentProfile = inserted;
  }
}

function setupTopBar() {
  const welcomeName = document.getElementById('welcomeName');
  const roleBadge = document.getElementById('roleBadge');
  const logoutBtn = document.getElementById('logoutBtn');

  // Feature 29: Dynamic Welcome Message
  welcomeName.textContent = `Hi, ${currentProfile.full_name || currentUser.email}!`;

  if (currentProfile.role === 'pro') {
    roleBadge.textContent = 'Professional';
    roleBadge.classList.remove('bg-gray-200', 'bg-blue-500', 'text-white');
    roleBadge.classList.add('bg-secondary', 'text-gray-900');
  } else {
    roleBadge.textContent = 'Customer';
    roleBadge.classList.remove('bg-gray-200', 'bg-yellow-400', 'text-gray-900');
    roleBadge.classList.add('bg-primary', 'text-white');
  }

  logoutBtn?.addEventListener('click', async () => {
    await supabase.auth.signOut();
    window.location.href = 'index.html';
  });

  const supportBtn = document.getElementById('supportChatBtn');
  supportBtn?.addEventListener('click', () => {
    alert('Support is in demo mode. Please use the Messages tab for project communication.');
  });

  const overviewIntro = document.getElementById('overviewIntro');
  if (currentProfile.role === 'pro') {
    overviewIntro.textContent = 'You are logged in as a professional. Use the left menu to manage leads, portfolio and reviews.';
  } else {
    overviewIntro.textContent = 'You are logged in as a customer. Use the left menu to find professionals, manage reviews and your profile.';
  }
}

function setupSideNav() {
  const navItems = document.querySelectorAll('.nav-item');
  const navCustomer = document.querySelectorAll('.nav-customer');
  const navPro = document.querySelectorAll('.nav-pro');

  if (currentProfile.role === 'pro') {
    navCustomer.forEach(el => el.classList.add('hidden'));
  } else {
    navPro.forEach(el => el.classList.add('hidden'));
  }

  navItems.forEach(btn => {
    btn.addEventListener('click', () => {
      navItems.forEach(b => b.classList.remove('bg-primary', 'text-white'));
      btn.classList.add('bg-primary', 'text-white');
      const view = btn.getAttribute('data-view');
      switchView(view);
    });
  });

  // Feature 6-8: Wired up Quick Action buttons
  document.getElementById('qaFindPros')?.addEventListener('click', () => switchView('find-pros'));
  document.getElementById('qaUpdateProfile')?.addEventListener('click', () => switchView('profile'));
  document.getElementById('qaWallet')?.addEventListener('click', () => switchView('wallet'));
}

// Feature 5: Dynamic Activity Feed Update
function updateActivityFeed(message) {
    const feed = document.getElementById('activityFeed');
    if (feed) {
        const timestamp = new Date().toLocaleTimeString('en-ZA', { hour: '2-digit', minute: '2-digit' });
        const li = document.createElement('li');
        li.innerHTML = `• <span class="text-xs text-gray-500 dark:text-gray-400 mr-2">[${timestamp}]</span> ${message}`;
        feed.prepend(li);
        // Keep only the last 5 entries
        while (feed.children.length > 5) {
            feed.removeChild(feed.lastChild);
        }
    }
}

function switchView(viewId) {
  document.querySelectorAll('.dashboard-view').forEach(v => v.classList.remove('active'));
  const el = document.getElementById(`view-${viewId}`);
  if (el) el.classList.add('active');

  const backBtn = document.getElementById('backToSearchBtn');
  // Feature 22: "Back to Search" Button
  if (viewId === 'pro-page') {
      backBtn.classList.remove('hidden');
  } else {
      backBtn.classList.add('hidden');
  }
  
  // Close chat window if open (Feature: Chat)
  document.getElementById('chatWindow')?.classList.remove('flex');
  document.body.classList.remove('overflow-hidden');


  // Trigger data loads
  if (viewId === 'wallet') setupWalletDemo();
  if (viewId === 'profile') loadProfileForm();
  if (viewId === 'find-pros') setupFindPros(); 
  if (viewId === 'my-reviews') loadMyReviews();
  if (viewId === 'portfolio') setupPortfolio();
  if (viewId === 'pro-reviews') loadProReviews();
  if (viewId === 'messages') loadMessagesDemo();
}

// Feature: Chat Simulation Logic
function loadMessagesDemo() {
    console.log('Messages view loaded. Real-time chat integration pending.');
    const messagesList = document.getElementById('messagesList');
    if (messagesList) {
        messagesList.querySelectorAll('.btn-open-chat').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const partnerName = e.currentTarget.getAttribute('data-partner');
                openChat(partnerName);
            });
        });
    }
}

// Feature: Open Chat Window
function openChat(partnerName) {
    const chatWindow = document.getElementById('chatWindow');
    if (!chatWindow) return;

    chatWindow.classList.add('flex');
    document.body.classList.add('overflow-hidden');

    const chatHeader = chatWindow.querySelector('#chatPartnerName');
    const chatMessages = chatWindow.querySelector('#chatMessages');
    const chatForm = chatWindow.querySelector('#chatForm');

    chatHeader.textContent = `Chat with ${partnerName}`;
    chatMessages.innerHTML = `
        <div class="text-center text-xs text-gray-500 dark:text-gray-400 mb-4">You are now chatting with ${partnerName}.</div>
        <div class="flex justify-start mb-4">
            <div class="bg-gray-200 dark:bg-gray-700 p-3 rounded-xl max-w-[70%]">
                Hi! Thanks for reaching out. What can I help you with regarding the project?
            </div>
        </div>
    `;

    chatForm.onsubmit = (e) => {
        e.preventDefault();
        const input = chatForm.querySelector('input');
        const userMessage = input.value.trim();
        if (!userMessage) return;

        // User message bubble
        chatMessages.innerHTML += `
            <div class="flex justify-end mb-4">
                <div class="bg-primary text-white p-3 rounded-xl max-w-[70%]">
                    ${userMessage}
                </div>
            </div>
        `;
        chatMessages.scrollTop = chatMessages.scrollHeight;
        input.value = '';

        // Simulated Auto-Response
        setTimeout(() => {
            const botResponse = userMessage.toLowerCase().includes('quote') ? 
                "I'm reviewing the details now and will send the official quote within 2 hours." :
                "Understood. I'll check my schedule and get back to you with a site visit date.";
            chatMessages.innerHTML += `
                <div class="flex justify-start mb-4">
                    <div class="bg-gray-200 dark:bg-gray-700 p-3 rounded-xl max-w-[70%]">
                        ${partnerName}: ${botResponse}
                    </div>
                </div>
            `;
            chatMessages.scrollTop = chatMessages.scrollHeight;
        }, 1500);
        updateActivityFeed(`New message sent to ${partnerName}.`); // Feature 5: Update activity
    };
}


// ========== 7. WALLET DEMO (local only) - Unchanged Logic ==========

function setupWalletDemo() {
  const cardsContainer = document.getElementById('walletCards');
  const form = document.getElementById('walletForm');
  const feedback = document.getElementById('walletFeedback');
  if (!cardsContainer || !form) return;

  // Feature 18: Wallet Demo Persistence
  if (!window._walletCards) {
    window._walletCards = [{ last4: '4242', expiry: '08/28', isDefault: true }];
  }

  const render = () => {
    cardsContainer.innerHTML = '';
    window._walletCards.forEach(c => {
      const div = document.createElement('div');
      div.className = 'flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg px-3 py-3 border dark:border-gray-600';
      div.innerHTML = `
        <div>
          <p class="font-semibold text-sm dark:text-gray-50">**** **** **** ${c.last4}</p>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Expires ${c.expiry}</p>
        </div>
        <span class="text-xs text-gray-500 dark:text-gray-400">${c.isDefault ? 'DEFAULT (demo)' : 'Saved (demo)'}</span>
      `;
      cardsContainer.appendChild(div);
    });
  };
  render();

  form.onsubmit = (e) => {
    e.preventDefault();
    const num = document.getElementById('walletNumber').value.trim();
    const exp = document.getElementById('walletExpiry').value.trim();
    const cvc = document.getElementById('walletCvc').value.trim();
    const isDefault = document.getElementById('walletDefault').checked;

    if (num.length < 12 || !exp || !cvc) {
      feedback.textContent = 'Please enter a realistic demo card number, expiry and CVC.';
      feedback.classList.remove('text-green-600');
      feedback.classList.add('text-red-600');
      return;
    }

    if (isDefault) {
        window._walletCards.forEach(c => c.isDefault = false);
    }

    window._walletCards.push({ last4: num.slice(-4), expiry: exp, isDefault });
    render();

    // Feature 20: Form Reset on Submit
    document.getElementById('walletNumber').value = '';
    document.getElementById('walletExpiry').value = '';
    document.getElementById('walletCvc').value = '';
    document.getElementById('walletDefault').checked = false;

    feedback.textContent = 'Card stored in this browser only – no real payments.';
    feedback.classList.remove('text-red-600');
    feedback.classList.add('text-green-600');
  };
}

// ========== 8. PROFILE & VERIFICATION - Unchanged Logic ==========

// Feature 9: Profile Completion Status Calculation
function calculateProfileCompletion(p) {
    // Feature 9: Calculate based on filled profile fields
    const totalFields = 15;
    let filledFields = 0;
    
    if (p.full_name) filledFields++;
    if (p.province) filledFields++;
    if (p.city) filledFields++;
    if (p.bio) filledFields++;
    if (p.dob) filledFields++;
    if (p.id_number) filledFields++;
    
    if (p.role === 'customer') {
        if (p.favourite_project) filledFields += 2; 
    } else if (p.role === 'pro') {
        if (p.is_business) filledFields++;
        if (p.business_name) filledFields++;
        if (p.business_reg_number) filledFields++;
        if (p.main_service) filledFields++;
        if (p.service_area) filledFields++;
        // Mock portfolio/review counts for completion illusion
        filledFields += (p.portfolio_items?.length > 0 || 0);
        filledFields += (p.reviews_count > 0 || 0);
    }

    return Math.min(100, Math.round((filledFields / totalFields) * 100));
}

function loadProfileForm() {
  const p = currentProfile;
  const completion = calculateProfileCompletion(p);

  // Feature 9: Update profile title with completion status
  document.getElementById('view-profile').querySelector('h1').innerHTML = `<i class="fa-solid fa-user-gear mr-2"></i> Profile & Verification (${completion}%)`;


  document.getElementById('pfFullName').value = p.full_name || '';
  document.getElementById('pfEmail').value = currentUser.email || '';
  document.getElementById('pfProvince').value = p.province || '';
  document.getElementById('pfCity').value = p.city || '';
  document.getElementById('pfBio').value = p.bio || '';
  document.getElementById('pfDob').value = p.dob || '';
  document.getElementById('pfIdNumber').value = p.id_number || '';
  document.getElementById('pfFavProject').value = p.favourite_project || '';

  // Feature 15: Profile Role Hiding
  if (currentProfile.role === 'pro') {
    document.querySelectorAll('.pf-pro').forEach(el => el.classList.remove('hidden'));
    document.querySelectorAll('.pf-customer').forEach(el => el.classList.add('hidden'));
  } else {
    document.querySelectorAll('.pf-customer').forEach(el => el.classList.remove('hidden'));
    document.querySelectorAll('.pf-pro').forEach(el => el.classList.add('hidden'));
  }

  document.getElementById('pfIsBusiness').checked = !!p.is_business;
  document.getElementById('pfBusinessName').value = p.business_name || '';
  document.getElementById('pfBusinessReg').value = p.business_reg_number || '';
  document.getElementById('pfMainService').value = p.main_service || '';
  document.getElementById('pfServiceArea').value = p.service_area || '';

  const form = document.getElementById('profileForm');
  const feedback = document.getElementById('profileFeedback');

  form.onsubmit = async (e) => {
    e.preventDefault();
    const updates = {
      full_name: document.getElementById('pfFullName').value.trim(),
      province: document.getElementById('pfProvince').value.trim(),
      city: document.getElementById('pfCity').value.trim(),
      bio: document.getElementById('pfBio').value.trim(),
      dob: document.getElementById('pfDob').value || null,
      id_number: document.getElementById('pfIdNumber').value.trim() || null,
      favourite_project: document.getElementById('pfFavProject').value.trim() || null
    };

    if (currentProfile.role === 'pro') {
      updates.is_business = document.getElementById('pfIsBusiness').checked;
      updates.business_name = document.getElementById('pfBusinessName').value.trim() || null;
      updates.business_reg_number = document.getElementById('pfBusinessReg').value.trim() || null;
      updates.main_service = document.getElementById('pfMainService').value.trim() || null;
      updates.service_area = document.getElementById('pfServiceArea').value.trim() || null;
    }

    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', currentUser.id)
      .select()
      .single();

    if (error) {
      console.error(error);
      feedback.textContent = 'Error saving profile. Check console and Supabase policies.';
      feedback.classList.remove('text-green-600');
      feedback.classList.add('text-red-600');
    } else {
      currentProfile = data;
      // Feature 25: Profile Save Feedback
      feedback.textContent = 'Profile saved successfully.';
      feedback.classList.remove('text-red-600');
      feedback.classList.add('text-green-600');
      setupTopBar();
    }
  };
}

// ========== 9. FIND PROS, REVIEWS & PRO PAGE (ENHANCED) ==========

function setupFindPros() {
  const form = document.getElementById('findProsForm');
  const results = document.getElementById('prosResults');
  const citySelect = document.getElementById('searchCity');
  const industrySelect = document.getElementById('searchIndustry');

  // Populate Location dropdowns (FIXED glitch: runs every time)
  citySelect.innerHTML = '<option value="">Any Location</option>';
  saLocations.sort().forEach(city => {
      const option = document.createElement('option');
      option.value = city;
      option.textContent = city;
      citySelect.appendChild(option);
  });
  
  // Feature 21: Retain last selected city
  if (currentSearchCity) {
      citySelect.value = currentSearchCity;
  }
  
  // Populate Industry dropdown
  industrySelect.innerHTML = '<option value="">Any Industry</option>';
  saIndustries.forEach(industry => {
      const option = document.createElement('option');
      option.value = industry;
      option.textContent = industry;
      industrySelect.appendChild(option);
  });


  if (!form) return;

  form.onsubmit = async (e) => {
    e.preventDefault();
    const city = citySelect.value.trim();
    const industry = industrySelect.value.trim();
    const service = document.getElementById('searchService').value.trim();
    
    // Feature 21: Store current city selection
    currentSearchCity = city;

    let prosToDisplay = [];
    
    // 1. Fetch real Supabase data (placeholder)

    // 2. Inject Mock Data based on selected filters
    let mockPros = getMockPros(city, service);

    // Filter by industry (exact match)
    if (industry) {
        mockPros = mockPros.filter(p => p.main_service === industry);
    }
    
    // Combine real (empty for now) and mock data
    prosToDisplay = prosToDisplay.concat(mockPros);

    if (!prosToDisplay.length) {
      results.innerHTML = '<p class="text-sm text-gray-500 dark:text-gray-400 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md">No professionals found matching those filters. Try selecting a different location or industry.</p>';
      return;
    }

    // 3. Render Results
    results.innerHTML = '';
    prosToDisplay.forEach(pro => {
      const isMock = pro.id.startsWith('mock-');
      const avg = isMock ? pro.rating.toFixed(1) : 'New';
      const count = isMock ? pro.reviews_count : 0;
      const initial = pro.full_name[0] || 'P';
      const color = getInitialsColor(initial);

      const card = document.createElement('div');
      card.className = 'bg-white dark:bg-gray-800 rounded-xl p-5 shadow-md flex items-center justify-between transition-colors duration-300 border dark:border-gray-700 hover:shadow-lg';
      card.innerHTML = `
        <div class="flex items-center space-x-4">
            <div class="w-12 h-12 rounded-full ${color} flex items-center justify-center text-xl text-white font-bold overflow-hidden shadow-lg">
                ${pro.profile_pic_url ? `<img src="${pro.profile_pic_url}" alt="${pro.full_name}" class="w-full h-full object-cover">` : initial}
            </div>
            <div>
                <p class="text-lg font-bold dark:text-gray-50">${pro.full_name}</p>
                <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">
                    ${pro.main_service || 'General Builder'} • ${pro.city || 'ZA'}
                </p>
            </div>
        </div>
        <div class="text-right text-sm">
          <p class="mb-1 font-semibold dark:text-gray-50">
            <i class="fa-solid fa-star text-secondary mr-1"></i>
            ${avg === 'New' ? 'New listing' : `${avg} / 5 (${count})`}
          </p>
          <button data-pro="${pro.id}"
                  class="btn-view-pro-page text-primary font-semibold hover:underline">
            View Profile
          </button>
        </div>
      `;
      results.appendChild(card);
    });

    results.querySelectorAll('.btn-view-pro-page').forEach(btn => {
      btn.addEventListener('click', () => {
        const proId = btn.getAttribute('data-pro');
        loadProPublicPage(proId);
      });
    });
  };
}

// NEW: Load a Pro's Public Profile Page (YouTube Comments Style - Interactive Demo)
async function loadProPublicPage(proId) {
    switchView('pro-page');
    const container = document.getElementById('proPageContent');
    container.innerHTML = `<p class="text-lg text-center py-12 text-gray-500 dark:text-gray-400">Loading profile...</p>`;

    // 1. Fetch Profile (real or mock)
    let pro;
    let isMock = proId.startsWith('mock-');
    // Feature 12: Clean up mock ID for display
    let baseProId = proId.split('-copy')[0]; 
    
    if (isMock) {
        pro = allMockProfessionals.find(p => p.id === baseProId); 
        if (pro) {
             pro = JSON.parse(JSON.stringify(pro)); 
             pro.id = proId; 
        }
    } else {
        const { data } = await supabase.from('profiles').select('*').eq('id', proId).single();
        pro = data;
    }

    if (!pro) {
        container.innerHTML = `<p class="text-lg text-center py-12 text-red-600">Professional not found.</p>`;
        return;
    }

    // 2. Fetch Portfolio & Reviews (prioritise mock data for "aliveness")
    let portfolio = pro.portfolio_items || [];
    let reviews = pro.mock_reviews || [];

    if (!isMock) {
        const { data: realPortfolio } = await supabase.from('portfolio_items').select('*').eq('pro_id', proId).order('created_at', { ascending: false });
        portfolio = realPortfolio;
        const { data: realReviews } = await supabase.from('reviews').select(`*, customer:profiles(full_name)`).eq('pro_id', proId).order('created_at', { ascending: false });
        
        // Map real reviews to mock structure for display uniformity
        reviews = (realReviews || []).map(r => ({
            customer: r.customer?.full_name || 'Anonymous Customer',
            comment: r.comment,
            rating: r.rating,
            time: new Date(r.created_at).toLocaleDateString(),
            likes: Math.floor(Math.random() * 5),
            dislikes: Math.floor(Math.random() * 2)
        }));
    }

    // Calculate rating
    const ratings = reviews.map(r => r.rating);
    const avg = isMock ? pro.rating.toFixed(1) : (ratings.length ? (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1) : 'New');

    // Build the Pro Page HTML
    const initial = pro.full_name[0] || 'P';
    const initialColor = getInitialsColor(initial);

    container.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 mb-8 transition-colors duration-300 border dark:border-gray-700">
            <div class="flex items-start space-x-6 mb-5">
                <div class="w-20 h-20 rounded-full ${initialColor} flex items-center justify-center text-3xl text-white font-bold overflow-hidden shadow-lg">
                    ${pro.profile_pic_url ? `<img src="${pro.profile_pic_url}" alt="${pro.full_name}" class="w-full h-full object-cover">` : initial}
                </div>
                <div>
                    <h1 class="text-3xl font-extrabold text-primary">${pro.full_name} ${isMock ? ' (MOCK Verified)' : ''}</h1>
                    <p class="text-base text-gray-600 dark:text-gray-400 mt-1">${pro.main_service || 'General Contractor'} in ${pro.city || 'Location Unknown'}</p>
                    <p class="text-sm text-gray-500 dark:text-gray-400 mt-2 font-semibold">
                        <i class="fa-solid fa-star text-secondary mr-1"></i> ${avg} / 5 (${reviews.length} reviews)
                    </p>
                </div>
            </div>
            
            <p class="text-sm text-gray-700 dark:text-gray-300 mb-6 border-b dark:border-gray-700 pb-4">${pro.bio || 'This professional has not added a detailed bio yet.'}</p>

            <h2 class="text-xl font-bold mb-3 dark:text-gray-50">Portfolio Projects</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6" id="proPagePortfolio">
                ${portfolio.length > 0 ? portfolio.map(p => `
                    <div class="rounded-lg overflow-hidden border dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow">
                        <img src="${p.image_url}" alt="${p.title}" class="w-full h-24 object-cover">
                        <p class="p-2 text-xs font-semibold dark:text-gray-50">${p.title}</p>
                        <p class="px-2 pb-2 text-[10px] text-gray-500 dark:text-gray-400">${p.description}</p>
                    </div>
                `).join('') : '<p class="text-sm text-gray-500 dark:text-gray-400 col-span-4">No portfolio items added yet.</p>'}
            </div>
            
            <button id="startChatBtn" data-partner="${pro.full_name}" class="bg-primary text-white px-5 py-2 rounded-lg text-sm font-bold shadow-md hover:opacity-90 mt-3">
                <i class="fa-solid fa-message mr-2"></i> Start Project Chat
            </button>
        </div>

        <div class="mt-8">
            <h2 class="text-xl font-bold mb-4 dark:text-gray-50">Customer Reviews (${reviews.length})</h2>

            <div class="flex items-start space-x-4 mb-8">
                <div class="w-10 h-10 rounded-full bg-gray-400 flex items-center justify-center text-white text-sm font-bold">U</div>
                <form id="proPageReviewForm" class="flex-1">
                    <input type="text" placeholder="Add a public comment..." class="w-full p-2 border-b-2 dark:border-gray-700 dark:bg-gray-900 focus:border-primary outline-none text-sm dark:text-gray-50 transition-colors">
                    <div class="flex justify-end space-x-2 pt-3 hidden" id="reviewActions">
                        <button type="button" class="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-300" id="cancelReviewBtn">Cancel</button>
                        <button type="submit" class="bg-primary text-white px-3 py-1 rounded-full text-sm font-bold hover:opacity-90">Comment</button>
                    </div>
                </form>
            </div>

            <div id="proPageReviewsList" class="space-y-6">
                ${reviews.length > 0 ? reviews.map(r => {
                    const customerName = r.customer || 'Anonymous User';
                    const initial = customerName[0] || 'A';
                    const color = getInitialsColor(initial);
                    return `
                        <div class="flex items-start space-x-4">
                            <div class="w-10 h-10 rounded-full ${color} flex items-center justify-center text-white text-sm font-bold">${initial}</div>
                            <div class="flex-1">
                                <p class="text-sm font-semibold dark:text-gray-50">
                                    ${customerName}
                                    <span class="text-gray-500 dark:text-gray-400 font-normal ml-2">${renderStars(r.rating)} ${r.rating}</span>
                                    <span class="text-gray-500 dark:text-gray-400 font-normal ml-2 text-xs">
                                        ${r.time}
                                    </span>
                                </p>
                                <p class="text-sm text-gray-700 dark:text-gray-300 mt-1">${r.comment}</p>
                                <div class="flex space-x-4 text-xs text-gray-500 dark:text-gray-400 mt-2">
                                    <button data-action="like" class="hover:text-primary transition-colors"><i class="fa-regular fa-thumbs-up"></i> ${r.likes || 1}</button>
                                    <button data-action="dislike" class="hover:text-primary transition-colors"><i class="fa-regular fa-thumbs-down"></i> ${r.dislikes || 0}</button>
                                    <button data-action="reply" class="hover:text-primary transition-colors font-medium">Reply (Demo)</button>
                                </div>
                            </div>
                        </div>
                    `;
                }).join('') : '<p class="text-sm text-gray-500 dark:text-gray-400">No customer reviews yet. Be the first to comment!</p>'}
            </div>
        </div>
    `;

    // Feature 14: Wire up Start Chat Button
    document.getElementById('startChatBtn').addEventListener('click', (e) => {
        const partnerName = e.currentTarget.getAttribute('data-partner');
        openChat(partnerName);
    });

    // YouTube Comment Form Logic
    const reviewInput = container.querySelector('#proPageReviewForm input[type="text"]');
    const reviewActions = document.getElementById('reviewActions');
    const proPageReviewForm = document.getElementById('proPageReviewForm');
    
    reviewInput.addEventListener('focus', () => {
        reviewActions.classList.remove('hidden');
    });
    document.getElementById('cancelReviewBtn').addEventListener('click', (e) => {
        e.preventDefault();
        reviewActions.classList.add('hidden');
        reviewInput.value = '';
    });

    // CRITICAL FIX: Handle "Comment" submission, checking for MOCK ID (Fixes UUID Error)
    proPageReviewForm.onsubmit = async (e) => {
        e.preventDefault();
        const comment = reviewInput.value.trim();

        if (!currentUser || currentProfile.role !== 'customer') {
             // Feature 24: Custom sign-in alert
            alert('Please sign in as a customer to post a comment/review.');
            return;
        }

        if (!comment) return;
        
        // --- CRITICAL FIX 1 LOGIC: Checks if the Pro is a mock entry ---
        if (proId.startsWith('mock-')) {
            // Bypass Supabase for mock professionals, simulate success locally
            updateActivityFeed(`New comment added to mock profile ${pro.full_name}.`);
            alert('Your comment was posted! (Simulated success for mock profile). The page will now reload.');
            reviewInput.value = '';
            reviewActions.classList.add('hidden');
            loadProPublicPage(proId); // Reload to show new comment
            return;
        }
        // --- END CRITICAL FIX 1 LOGIC ---
        
        const { error } = await supabase.from('reviews').insert({
            pro_id: proId,
            customer_id: currentUser.id,
            rating: 5, 
            comment: comment
        });

        if (error) alert('Error adding comment: ' + error.message);
        else {
            // Feature 20: Form Reset on Submit
            reviewInput.value = '';
            reviewActions.classList.add('hidden');
            updateActivityFeed(`New review posted for Pro ID ${proId.substring(0, 8)}...`); // Feature 5: Update activity
            alert('Your comment was posted! The page will now reload with the updated review.');
            loadProPublicPage(proId); // Reload to show new comment
        }
    };
    
    // Feature 13: Handle Interactive Buttons
    container.querySelectorAll('#proPageReviewsList button').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const action = e.currentTarget.getAttribute('data-action');
            alert(`Demo interaction: You clicked '${action}' on a comment. In a live system, this would update a 'comment_likes' table.`);
        });
    });
}


// customer’s own reviews (unchanged logic)
async function loadMyReviews() {
    const container = document.getElementById('myReviewsList');
    const { data, error } = await supabase
        .from('reviews')
        .select('*')
        .eq('customer_id', currentUser.id)
        .order('created_at', { ascending: false });

    if (error) {
        container.innerHTML = '<p class="text-sm text-red-600">Error loading your reviews.</p>';
        return;
    }
    if (!data.length) {
        container.innerHTML = '<p class="text-sm text-gray-500 dark:text-gray-400 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md">You have not left any reviews yet.</p>';
        return;
    }

    container.innerHTML = '';
    data.forEach(r => {
        const div = document.createElement('div');
        div.className = 'bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md flex justify-between items-start transition-colors duration-300 border dark:border-gray-700';
        div.innerHTML = `
            <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 mb-1">Pro ID: <span class="font-mono">${r.pro_id.substring(0, 8)}...</span></p>
                <p class="text-base font-bold dark:text-gray-50">⭐ ${r.rating}</p>
                <p class="text-sm text-gray-700 dark:text-gray-300 mt-1">${r.comment}</p>
            </div>
            <div class="text-right text-xs space-y-1">
                <button data-id="${r.id}" class="btn-edit-review text-primary font-semibold hover:underline block">Edit</button>
                <button data-id="${r.id}" class="btn-delete-review text-red-600 font-semibold hover:underline block">Delete</button>
            </div>
        `;
        container.appendChild(div);
    });

    container.querySelectorAll('.btn-edit-review').forEach(btn => {
        btn.addEventListener('click', async () => {
            const id = btn.getAttribute('data-id');
            const newComment = prompt('Edit your comment:');
            if (!newComment) return;
            const { error } = await supabase
                .from('reviews')
                .update({ comment: newComment })
                .eq('id', id)
                .eq('customer_id', currentUser.id);
            if (error) alert('Error updating review.');
            else loadMyReviews();
        });
    });

    container.querySelectorAll('.btn-delete-review').forEach(btn => {
        btn.addEventListener('click', async () => {
            const id = btn.getAttribute('data-id');
            if (!confirm('Delete this review?')) return;
            const { error } = await supabase
                .from('reviews')
                .delete()
                .eq('id', id)
                .eq('customer_id', currentUser.id);
            if (error) alert('Error deleting review.');
            else loadMyReviews();
        });
    });

    const form = document.getElementById('addReviewForm');
    form.onsubmit = async (e) => {
        e.preventDefault();
        const proId = document.getElementById('reviewProId').value.trim();
        const rating = parseInt(document.getElementById('reviewRating').value, 10);
        const comment = document.getElementById('reviewComment').value.trim();
        if (!proId || !rating || !comment) {
            alert('Please fill in pro ID, rating and comment.');
            return;
        }
        const { error } = await supabase.from('reviews').insert({
            pro_id: proId,
            customer_id: currentUser.id,
            rating,
            comment
        });
        if (error) alert('Error adding review: ' + error.message);
        else {
            // Feature 20: Form Reset on Submit
            form.reset();
            document.getElementById('reviewRating').value = '5';
            loadMyReviews();
        }
    };
}


// ========== 10. PRO PORTFOLIO & REVIEWS (DESIGN ENHANCED) ==========

function setupPortfolio() {
    if (currentProfile.role !== 'pro') return;
    const list = document.getElementById('portfolioList');
    const form = document.getElementById('portfolioForm');

    const load = async () => {
        const { data, error } = await supabase
            .from('portfolio_items')
            .select('*')
            .eq('pro_id', currentUser.id)
            .order('created_at', { ascending: false });
        if (error) {
            list.innerHTML = '<p class="text-sm text-red-600">Error loading portfolio.</p>';
            return;
        }
        if (!data.length) {
            list.innerHTML = '<p class="text-sm text-gray-500 dark:text-gray-400 p-4 bg-white dark:bg-gray-800 rounded-xl shadow-md col-span-2">No projects yet. Add your first one above.</p>';
            return;
        }
        list.innerHTML = '';
        data.forEach(p => {
            const div = document.createElement('div');
            div.className = 'bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden transition-colors duration-300 border dark:border-gray-700';
            div.innerHTML = `
                <div class="h-40 bg-gray-100 dark:bg-gray-700">
                    ${p.image_url ? `<img src="${p.image_url}" alt="${p.title}" class="w-full h-full object-cover">` : '<div class="w-full h-full flex items-center justify-center text-gray-500">No Image</div>'}
                </div>
                <div class="p-4 text-sm">
                    <p class="font-bold dark:text-gray-50">${p.title}</p>
                    <p class="text-gray-600 dark:text-gray-400 text-xs mt-1">${p.description || 'No description provided.'}</p>
                </div>
            `;
            list.appendChild(div);
        });
    };

    load();

    form.onsubmit = async (e) => {
        e.preventDefault();
        const title = document.getElementById('portfolioTitle').value.trim();
        const desc = document.getElementById('portfolioDescription').value.trim();
        const img = document.getElementById('portfolioImageUrl').value.trim();
        if (!title || !img) {
            alert('Please at least add a title and an image URL.');
            return;
        }
        const { error } = await supabase
            .from('portfolio_items')
            .insert({
                pro_id: currentUser.id,
                title,
                description: desc,
                image_url: img
            });
        if (error) alert('Error saving project: ' + error.message);
        else {
            // Feature 20: Form Reset on Submit
            form.reset();
            load();
        }
    };
}

async function loadProReviews() {
    if (currentProfile.role !== 'pro') return;
    const summary = document.getElementById('proRatingSummary');
    const list = document.getElementById('proReviewsList');

    const { data, error } = await supabase
        .from('reviews')
        .select('*, customer:profiles(full_name)')
        .eq('pro_id', currentUser.id)
        .order('created_at', { ascending: false });

    if (error) {
        summary.textContent = 'Error loading reviews.';
        return;
    }
    if (!data.length) {
        summary.innerHTML = '<p class="text-sm text-gray-500 dark:text-gray-400">No reviews yet. Deliver great work and ask customers to leave feedback.</p>';
        list.innerHTML = '';
        return;
    }

    const ratings = data.map(r => r.rating);
    const avg = (ratings.reduce((a, b) => a + b, 0) / ratings.length).toFixed(1);
    
    // Feature 10: Enhanced visual summary
    summary.innerHTML = `
        <p class="text-lg dark:text-gray-50 font-bold">
            <i class="fa-solid fa-star text-secondary mr-2"></i>
            Average rating: <span class="text-primary">${avg}/5</span> from ${ratings.length} review(s).
        </p>
    `;

    list.innerHTML = '';
    data.forEach(r => {
        const div = document.createElement('div');
        const customerName = r.customer ? r.customer.full_name : 'Anonymous Customer';
        div.className = 'bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md transition-colors duration-300 border dark:border-gray-700';
        div.innerHTML = `
            <p class="text-sm font-bold dark:text-gray-50">${customerName} <span class="text-gray-500 dark:text-gray-400 ml-2">⭐ ${r.rating}</span></p>
            <p class="text-sm text-gray-700 dark:text-gray-300 mt-2">${r.comment}</p>
            <p class="text-xs text-gray-400 mt-2">Reviewed on: ${new Date(r.created_at).toLocaleDateString()}</p>
        `;
        list.appendChild(div);
    });
}
