document.addEventListener('DOMContentLoaded', () => {

    
    const languageSwitcher = document.getElementById('language-switcher');
    const elementsToTranslate = document.querySelectorAll('[data-lang-key]');
    const placeholdersToTranslate = document.querySelectorAll('[data-lang-placeholder-key]');

    
    const translations = window.translations;

    const setLanguage = (lang) => {
        elementsToTranslate.forEach(element => {
            const key = element.getAttribute('data-lang-key');
            if (translations[lang] && translations[lang][key]) {
                element.textContent = translations[lang][key];
            }
        });

        placeholdersToTranslate.forEach(element => {
            const key = element.getAttribute('data-lang-placeholder-key');
            if (translations[lang] && translations[lang][key]) {
                element.placeholder = translations[lang][key];
            }
        });
    };

    
    let currentLang = localStorage.getItem('lang') || 'en';
    languageSwitcher.value = currentLang;
    setLanguage(currentLang);

    languageSwitcher.addEventListener('change', (event) => {
        currentLang = event.target.value;
        localStorage.setItem('lang', currentLang);
        setLanguage(currentLang);
    });

    
    const filterGroups = document.querySelectorAll('.filter-group');
    const recommendationCards = document.querySelectorAll('.recommendation-card');
    const getRecommendationsBtn = document.getElementById('get-recommendations-btn');
    const resetBtn = document.getElementById('reset-filters-btn');
    const activeFilters = {
        qualification: '',
        skills: new Set(),
        stipend: '',
        location: ''
    };

    
    const filterInternships = () => {
        recommendationCards.forEach(card => {
            const qualificationMatch = !activeFilters.qualification || card.getAttribute('data-qualification') === activeFilters.qualification;
            const stipendMatch = !activeFilters.stipend || card.getAttribute('data-stipend') === activeFilters.stipend;
            const locationMatch = !activeFilters.location || card.getAttribute('data-location') === activeFilters.location;

            
            const cardSkills = card.getAttribute('data-skills').split(',').map(skill => skill.trim());
            const skillsMatch = activeFilters.skills.size === 0 || [...activeFilters.skills].some(skill => cardSkills.includes(skill));

            if (qualificationMatch && stipendMatch && locationMatch && skillsMatch) {
                card.style.display = 'block';
            } else {
                card.style.display = 'none';
            }
        });
    };

    
    filterGroups.forEach(group => {
        const tags = group.querySelectorAll('.filter-tag');
        const filterType = group.getAttribute('data-filter-type');

        tags.forEach(tag => {
            tag.addEventListener('click', () => {
                const filterValue = tag.getAttribute('data-filter');
                if (filterType === 'skills') {
                    if (activeFilters.skills.has(filterValue)) {
                        activeFilters.skills.delete(filterValue);
                        tag.classList.remove('selected');
                    } else {
                        activeFilters.skills.add(filterValue);
                        tag.classList.add('selected');
                    }
                } else {
                    tags.forEach(otherTag => {
                        if (otherTag !== tag) {
                            otherTag.classList.remove('selected');
                        }
                    });
                    if (activeFilters[filterType] === filterValue) {
                        activeFilters[filterType] = '';
                        tag.classList.remove('selected');
                    } else {
                        activeFilters[filterType] = filterValue;
                        tag.classList.add('selected');
                    }
                }
                filterInternships(); 
            });
        });
    });

    
    getRecommendationsBtn.addEventListener('click', () => {
        filterInternships(); 
    });

    
    if (resetBtn) {
        resetBtn.addEventListener('click', () => {
            
            activeFilters.qualification = '';
            activeFilters.stipend = '';
            activeFilters.location = '';
            activeFilters.skills.clear();

            
            document.querySelectorAll('.filter-tag.selected').forEach(tag => {
                tag.classList.remove('selected');
            });

            
            document.getElementById('state-select').value = '';
            document.getElementById('city-select').innerHTML = '<option value="">Select City</option>';
            document.getElementById('city-select').disabled = true;

            
            filterInternships();
        });
    }

    
    const userSkillInput = document.getElementById('user-skill-input');
    const addSkillBtn = document.getElementById('add-skill-btn');
    const skillsFilterTagsContainer = document.getElementById('skills-filter-tags');

    if (addSkillBtn) {
        addSkillBtn.addEventListener('click', () => {
            const skillName = userSkillInput.value.trim();
            if (skillName) {
                const normalizedSkill = skillName.toLowerCase().replace(/\s/g, '');
                if (!activeFilters.skills.has(normalizedSkill)) {
                    
                    const newTag = document.createElement('span');
                    newTag.className = 'filter-tag selected';
                    newTag.textContent = skillName;
                    newTag.setAttribute('data-filter', normalizedSkill);

                    
                    newTag.addEventListener('click', () => {
                        if (activeFilters.skills.has(normalizedSkill)) {
                            activeFilters.skills.delete(normalizedSkill);
                            newTag.classList.remove('selected');
                        } else {
                            activeFilters.skills.add(normalizedSkill);
                            newTag.classList.add('selected');
                        }
                        filterInternships();
                    });

                    
                    activeFilters.skills.add(normalizedSkill);
                    skillsFilterTagsContainer.appendChild(newTag);
                }
                userSkillInput.value = ''; 
                filterInternships();
            }
        });
    }

   
    const stateSelect = document.getElementById('state-select');
    const citySelect = document.getElementById('city-select');

    const locations = {
        'Maharashtra': ['Mumbai', 'Pune', 'Nagpur'],
        'Karnataka': ['Bangalore', 'Mysore', 'Hubli'],
        'Delhi': ['Delhi'],
        'Telangana': ['Hyderabad', 'Warangal'],
        'Remote': ['Remote'],
    };

    
    for (const state in locations) {
        const option = document.createElement('option');
        option.value = state.toLowerCase().replace(/\s/g, '');
        option.textContent = state;
        stateSelect.appendChild(option);
    }

    
    stateSelect.addEventListener('change', (e) => {
        const selectedState = e.target.value;
        citySelect.innerHTML = '<option value="">Select City</option>';
        citySelect.disabled = true;
        activeFilters.location = '';

        if (selectedState && locations[e.target.options[e.target.selectedIndex].text]) {
            locations[e.target.options[e.target.selectedIndex].text].forEach(city => {
                const option = document.createElement('option');
                option.value = city.toLowerCase().replace(/\s/g, '');
                option.textContent = city;
                citySelect.appendChild(option);
            });
            citySelect.disabled = false;
        }

        if (selectedState === 'remote') {
            activeFilters.location = 'remote';
        }
        filterInternships(); 
    });

    
    citySelect.addEventListener('change', (e) => {
        activeFilters.location = e.target.value;
        filterInternships(); 
    });

    
    filterInternships();
});