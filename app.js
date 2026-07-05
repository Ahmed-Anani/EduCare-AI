// Initialize Lucide Icons
lucide.createIcons();

// Simple UI interactions
document.addEventListener('DOMContentLoaded', () => {
    
    // Sidebar Categories Logic
    const categoryItems = document.querySelectorAll('.category-item');
    const subCategoryItems = document.querySelectorAll('.sub-category-item');
    const speechSub = document.getElementById('speech-sub');
    
    // Hide speech sub initially to make it expandable
    if (speechSub) speechSub.style.display = 'none';

    const clearActiveCategories = () => {
        categoryItems.forEach(item => item.classList.remove('active'));
        subCategoryItems.forEach(item => item.classList.remove('active'));
    };

    categoryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            if (item.id === 'speech-category') {
                const isHidden = speechSub.style.display === 'none';
                speechSub.style.display = isHidden ? 'flex' : 'none';
                
                const newIconName = isHidden ? 'chevron-up' : 'chevron-down';
                const currentChevron = document.getElementById('speech-chevron');
                
                if (currentChevron) {
                    const parent = currentChevron.parentNode;
                    const newIcon = document.createElement('i');
                    newIcon.setAttribute('data-lucide', newIconName);
                    newIcon.id = 'speech-chevron';
                    parent.replaceChild(newIcon, currentChevron);
                    lucide.createIcons({ nameAttr: 'data-lucide', attrs: { id: 'speech-chevron' } });
                }
                return;
            }

            clearActiveCategories();
            item.classList.add('active');
        });
    });

    subCategoryItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            clearActiveCategories();
            item.classList.add('active');
        });
    });

    // Add New Case Button Logic
    const addCaseBtn = document.querySelector('.add-case-btn');
    if (addCaseBtn) {
        addCaseBtn.addEventListener('click', () => {
            clearActiveCategories();
            
            // Clear inputs in Case Analysis
            const textareas = document.querySelectorAll('.section-case-input textarea');
            const inputs = document.querySelectorAll('.section-case-input input');
            textareas.forEach(t => t.value = '');
            inputs.forEach(i => i.value = '');

            // Hide results
            const resultsSection = document.getElementById('results-section');
            if (resultsSection) {
                resultsSection.style.display = 'none';
                resultsSection.classList.remove('animate-fade-in');
            }

            // Scroll to top
            const dashboardScroll = document.querySelector('.dashboard-scroll-area');
            if (dashboardScroll) {
                dashboardScroll.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }

    // Header nav item click handler
    const navItems = document.querySelectorAll('.nav-item');
    const dashboardScrollArea = document.querySelector('.dashboard-scroll-area');
    
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            const text = item.querySelector('span') ? item.querySelector('span').innerText.trim() : '';
            
            if (text === 'الرئيسية') {
                if (dashboardScrollArea) dashboardScrollArea.scrollTo({ top: 0, behavior: 'smooth' });
            } else if (text === 'تحليل الحالات') {
                const section = document.querySelector('.section-case-input');
                if (section) section.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } else if (text === 'مقياس الذكاء') {
                const section = document.querySelector('.section-iq-test');
                if (section) section.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else if (text === 'الخطط العلاجية') {
                const planModal = document.getElementById('plan-modal');
                if (planModal) planModal.style.display = 'flex';
            } else if (text === 'برامج تنمية المهارات') {
                const section = document.querySelector('.section-skills');
                if (section) section.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else if (text === 'مكتبة التربية الخاصة') {
                const section = document.querySelector('.section-library');
                if (section) section.scrollIntoView({ behavior: 'smooth', block: 'center' });
            } else if (text === 'الشات بوت الذكي') {
                const chatInput = document.querySelector('.chat-input');
                if (chatInput) {
                    chatInput.focus();
                    chatInput.style.boxShadow = '0 0 0 3px rgba(93, 95, 239, 0.3)';
                    setTimeout(() => chatInput.style.boxShadow = 'none', 1000);
                }
            }
        });
    });

    // Chatbot interactive logic
    const sendBtn = document.querySelector('.send-btn');
    const chatInput = document.querySelector('.chat-input');
    const chatHistory = document.getElementById('chat-history');
    const quickActions = document.getElementById('quick-actions');
    
    if (sendBtn && chatInput && chatHistory) {
        const addMessage = (text, sender) => {
            if (quickActions && quickActions.style.display !== 'none') {
                quickActions.style.display = 'none';
            }

            const msgDiv = document.createElement('div');
            msgDiv.className = `chat-message ${sender} animate-fade-in`;
            
            const iconName = sender === 'bot' ? 'bot' : 'user';
            
            msgDiv.innerHTML = `
                <div class="msg-avatar"><i data-lucide="${iconName}" style="color: var(--primary-color);"></i></div>
                <div class="msg-bubble">${text}</div>
            `;
            
            chatHistory.appendChild(msgDiv);
            lucide.createIcons();
            chatHistory.scrollTop = chatHistory.scrollHeight;
        };

        const showTyping = () => {
            const typingDiv = document.createElement('div');
            typingDiv.className = 'chat-message bot typing-message animate-fade-in';
            typingDiv.id = 'typing-indicator-wrapper';
            typingDiv.innerHTML = `
                <div class="msg-avatar"><i data-lucide="bot" style="color: var(--primary-color);"></i></div>
                <div class="msg-bubble typing-indicator">
                    <span></span><span></span><span></span>
                </div>
            `;
            chatHistory.appendChild(typingDiv);
            lucide.createIcons();
            chatHistory.scrollTop = chatHistory.scrollHeight;
        };

        const removeTyping = () => {
            const typingDiv = document.getElementById('typing-indicator-wrapper');
            if (typingDiv) {
                typingDiv.remove();
            }
        };

        const handleSend = () => {
            const text = chatInput.value.trim();
            if (text !== '') {
                addMessage(text, 'user');
                chatInput.value = '';
                showTyping();

                setTimeout(() => {
                    removeTyping();
                    const botResponses = [
                        "هذا سؤال ممتاز، للتعامل مع هذه الحالة ينصح بالبدء بجلسات التخاطب مرتين أسبوعياً.",
                        "مقياس ستانفورد بينيه سيعطينا صورة أوضح عن العمر العقلي، هل تود أن نبدأ بتطبيقه؟",
                        "يمكنني تجهيز خطة علاجية مقترحة بناءً على التقييم المبدئي، هل أبدأ في ذلك؟",
                        "يوجد العديد من الأنشطة في المكتبة لتنمية مهارات الانتباه والتركيز، يمكنك الاطلاع عليها."
                    ];
                    const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
                    addMessage(randomResponse, 'bot');
                }, 1500);
            }
        };

        sendBtn.addEventListener('click', handleSend);
        
        chatInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                handleSend();
            }
        });

        if (quickActions) {
            const actionBtns = quickActions.querySelectorAll('.quick-action-btn');
            actionBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    chatInput.value = btn.innerText.trim();
                    handleSend();
                });
            });
        }
    }

    // File Upload Logic
    const uploadBox = document.getElementById('upload-box');
    const fileUploadInput = document.getElementById('file-upload-input');
    const fileListContainer = document.getElementById('file-list');

    if (uploadBox && fileUploadInput) {
        uploadBox.addEventListener('click', () => {
            fileUploadInput.click();
        });

        uploadBox.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadBox.style.backgroundColor = '#e0e2ff';
            uploadBox.style.borderColor = 'var(--primary-color)';
        });

        uploadBox.addEventListener('dragleave', (e) => {
            e.preventDefault();
            uploadBox.style.backgroundColor = 'var(--primary-light)';
        });

        uploadBox.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadBox.style.backgroundColor = 'var(--primary-light)';
            if (e.dataTransfer.files.length > 0) {
                handleFiles(e.dataTransfer.files);
            }
        });

        fileUploadInput.addEventListener('change', (e) => {
            if (e.target.files.length > 0) {
                handleFiles(e.target.files);
            }
        });

        const handleFiles = (files) => {
            Array.from(files).forEach(file => {
                const fileItem = document.createElement('div');
                fileItem.style.display = 'flex';
                fileItem.style.alignItems = 'center';
                fileItem.style.justifyContent = 'space-between';
                fileItem.style.backgroundColor = 'var(--bg-color)';
                fileItem.style.padding = '0.5rem 1rem';
                fileItem.style.borderRadius = '8px';
                fileItem.style.border = '1px solid var(--border-color)';
                fileItem.className = 'animate-fade-in';

                const leftSide = document.createElement('div');
                leftSide.style.display = 'flex';
                leftSide.style.alignItems = 'center';
                leftSide.style.gap = '0.5rem';

                const fileIcon = document.createElement('i');
                fileIcon.setAttribute('data-lucide', 'file');
                fileIcon.style.width = '16px';
                fileIcon.style.height = '16px';
                fileIcon.style.color = 'var(--primary-color)';

                const fileName = document.createElement('span');
                fileName.innerText = file.name;
                fileName.style.fontSize = '0.85rem';
                fileName.style.color = 'var(--secondary-color)';
                fileName.style.fontWeight = '600';

                leftSide.appendChild(fileIcon);
                leftSide.appendChild(fileName);

                const removeBtn = document.createElement('i');
                removeBtn.setAttribute('data-lucide', 'x-circle');
                removeBtn.style.color = '#ee5d50';
                removeBtn.style.width = '18px';
                removeBtn.style.height = '18px';
                removeBtn.style.cursor = 'pointer';

                removeBtn.addEventListener('click', () => {
                    fileItem.remove();
                });

                fileItem.appendChild(leftSide);
                fileItem.appendChild(removeBtn);
                fileListContainer.appendChild(fileItem);
            });
            lucide.createIcons();
            
            // Clear input so same file can be selected again if removed
            fileUploadInput.value = '';
        };
    }

    // Case Analysis Logic
    const analyzeBtn = document.getElementById('analyze-btn');
    const analyzeBtnText = document.getElementById('analyze-btn-text');
    const resultsSection = document.getElementById('results-section');

    if (analyzeBtn && resultsSection) {
        analyzeBtn.addEventListener('click', () => {
            const currentIcon = analyzeBtn.querySelector('.lucide');
            
            // Create loading icon
            const loadingIcon = document.createElement('i');
            loadingIcon.setAttribute('data-lucide', 'loader');
            loadingIcon.className = 'mr-2 animate-spin';
            loadingIcon.id = 'analyze-btn-icon';
            
            analyzeBtn.replaceChild(loadingIcon, currentIcon);
            lucide.createIcons({ nameAttr: 'data-lucide', attrs: { id: 'analyze-btn-icon' } });
            
            const originalText = analyzeBtnText.innerText;
            analyzeBtnText.innerText = 'جاري التحليل...';
            analyzeBtn.disabled = true;
            analyzeBtn.style.opacity = '0.8';

            // Simulate API call
            setTimeout(() => {
                // Restore button
                const tempIcon = analyzeBtn.querySelector('.lucide');
                const settingsIcon = document.createElement('i');
                settingsIcon.setAttribute('data-lucide', 'settings');
                settingsIcon.className = 'mr-2';
                settingsIcon.id = 'analyze-btn-icon';
                
                analyzeBtn.replaceChild(settingsIcon, tempIcon);
                lucide.createIcons({ nameAttr: 'data-lucide', attrs: { id: 'analyze-btn-icon' } });
                
                analyzeBtnText.innerText = originalText;
                analyzeBtn.disabled = false;
                analyzeBtn.style.opacity = '1';

                // Show results
                resultsSection.style.display = 'block';
                resultsSection.classList.add('animate-fade-in');
                
                // Scroll to results
                setTimeout(() => {
                    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }, 2500);
        });
    }

    // IQ Modal Logic
    const openIqBtn = document.getElementById('open-iq-btn');
    const closeIqBtn = document.getElementById('close-iq-modal');
    const iqModal = document.getElementById('iq-modal');
    const calculateIqBtn = document.getElementById('calculate-iq-btn');
    const chronoAgeInput = document.getElementById('iq-chrono-age');
    const mentalAgeInput = document.getElementById('iq-mental-age');
    const iqResultContainer = document.getElementById('iq-result-container');
    const iqScoreEl = document.getElementById('iq-score');
    const iqCategoryEl = document.getElementById('iq-category');

    if (openIqBtn && iqModal) {
        openIqBtn.addEventListener('click', () => {
            iqModal.style.display = 'flex';
        });

        const closeModal = () => {
            iqModal.style.display = 'none';
            // Reset fields
            chronoAgeInput.value = '';
            mentalAgeInput.value = '';
            iqResultContainer.style.display = 'none';
        };

        closeIqBtn.addEventListener('click', closeModal);

        // Close when clicking outside
        iqModal.addEventListener('click', (e) => {
            if (e.target === iqModal) {
                closeModal();
            }
        });

        calculateIqBtn.addEventListener('click', () => {
            const ca = parseFloat(chronoAgeInput.value);
            const ma = parseFloat(mentalAgeInput.value);

            if (!ca || !ma || ca <= 0 || ma <= 0) {
                alert('الرجاء إدخال قيم صحيحة للعمر الزمني والعمر العقلي.');
                return;
            }

            const iq = Math.round((ma / ca) * 100);
            iqScoreEl.innerText = iq;

            let category = '';
            let color = '';

            if (iq >= 130) {
                category = 'موهوب جداً';
                color = '#7b61ff'; // purple
            } else if (iq >= 120) {
                category = 'موهوب';
                color = '#00d2ff'; // blue
            } else if (iq >= 110) {
                category = 'فوق المتوسط';
                color = '#05cd99'; // green
            } else if (iq >= 90) {
                category = 'متوسط';
                color = '#05cd99'; // green
            } else if (iq >= 80) {
                category = 'دون المتوسط';
                color = '#ffb547'; // orange
            } else if (iq >= 70) {
                category = 'بطيء التعلم';
                color = '#ee5d50'; // red
            } else if (iq >= 50) {
                category = 'إعاقة عقلية بسيطة';
                color = '#ee5d50';
            } else if (iq >= 35) {
                category = 'إعاقة عقلية متوسطة';
                color = '#ee5d50';
            } else if (iq >= 20) {
                category = 'إعاقة عقلية شديدة';
                color = '#ee5d50';
            } else {
                category = 'إعاقة عقلية اعتمادية';
                color = '#ee5d50';
            }

            iqCategoryEl.innerText = category;
            iqCategoryEl.style.color = color;
            iqScoreEl.style.color = color;

            iqResultContainer.style.display = 'block';
            iqResultContainer.classList.add('animate-fade-in');
        });
    }

    // Activities Library Logic
    const activityItems = document.querySelectorAll('.activity-item');
    const activityModal = document.getElementById('activity-modal');
    const closeActivityModalBtn = document.getElementById('close-activity-modal');
    const closeActivityBtnBottom = document.getElementById('close-activity-btn-bottom');
    const activityModalTitle = document.getElementById('activity-modal-title');
    const activityModalContent = document.getElementById('activity-modal-content');

    const activityData = {
        'الحيوانات': ['أسد 🦁', 'فيل 🐘', 'زرافة 🦒', 'قرد 🐒'],
        'الطيور': ['نسر 🦅', 'ببغاء 🦜', 'حمامة 🕊️', 'بومة 🦉'],
        'الأسماك': ['سمكة 🐟', 'دولفين 🐬', 'قرش 🦈', 'حوت 🐋'],
        'المهن': ['طبيب 👨‍⚕️', 'معلم 👨‍🏫', 'شرطي 👮‍♂️', 'إطفائي 👨‍🚒'],
        'الملابس': ['قميص 👕', 'بنطال 👖', 'حذاء 👟', 'قبعة 🧢'],
        'المواصلات': ['سيارة 🚗', 'طائرة ✈️', 'قطار 🚆', 'دراجة 🚲'],
        'المقارنات': ['كبير / صغير', 'طويل / قصير', 'سريع / بطيء', 'فوق / تحت'],
        'الأشكال': ['دائرة 🔴', 'مربع 🟩', 'مثلث 🔺', 'نجمة ⭐'],
        'البازل': ['بازل 2 قطع', 'بازل 3 قطع', 'بازل 4 قطع', 'مطابقة ألوان']
    };

    if (activityModal) {
        const closeActivityModal = () => {
            activityModal.style.display = 'none';
        };

        if (closeActivityModalBtn) closeActivityModalBtn.addEventListener('click', closeActivityModal);
        if (closeActivityBtnBottom) closeActivityBtnBottom.addEventListener('click', closeActivityModal);
        
        activityModal.addEventListener('click', (e) => {
            if (e.target === activityModal) {
                closeActivityModal();
            }
        });

        activityItems.forEach(item => {
            item.addEventListener('click', () => {
                const titleSpan = item.querySelector('span');
                if (!titleSpan) return;
                
                const title = titleSpan.innerText;
                const iconBox = item.querySelector('.icon-box');
                const icon = iconBox ? iconBox.innerHTML : '';
                
                activityModalTitle.innerText = `أنشطة ${title} ${icon}`;
                
                const items = activityData[title] || ['لا توجد أنشطة حالياً'];
                
                activityModalContent.innerHTML = '';
                items.forEach(text => {
                    const div = document.createElement('div');
                    div.style.padding = '2rem 1rem';
                    div.style.backgroundColor = 'var(--bg-color)';
                    div.style.borderRadius = '12px';
                    div.style.fontSize = '1.2rem';
                    div.style.fontWeight = 'bold';
                    div.style.color = 'var(--secondary-color)';
                    div.style.display = 'flex';
                    div.style.alignItems = 'center';
                    div.style.justifyContent = 'center';
                    div.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';
                    div.style.cursor = 'pointer';
                    div.style.transition = 'all 0.2s ease';
                    div.onmouseover = () => {
                        div.style.transform = 'translateY(-5px)';
                        div.style.boxShadow = '0 8px 15px rgba(0,0,0,0.1)';
                    };
                    div.onmouseout = () => {
                        div.style.transform = 'translateY(0)';
                        div.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';
                    };
                    div.innerText = text;
                    activityModalContent.appendChild(div);
                });

                activityModal.style.display = 'flex';
            });
        });
    }

    // Treatment Plan Modal Logic
    const openPlanBtn = document.getElementById('open-plan-btn');
    const planModal = document.getElementById('plan-modal');
    const closePlanModalBtn = document.getElementById('close-plan-modal');
    const closePlanBtnBottom = document.getElementById('close-plan-btn-bottom');

    if (openPlanBtn && planModal) {
        openPlanBtn.addEventListener('click', () => {
            planModal.style.display = 'flex';
        });

        const closePlanModal = () => {
            planModal.style.display = 'none';
        };

        if (closePlanModalBtn) closePlanModalBtn.addEventListener('click', closePlanModal);
        if (closePlanBtnBottom) closePlanBtnBottom.addEventListener('click', closePlanModal);
        
        planModal.addEventListener('click', (e) => {
            if (e.target === planModal) {
                closePlanModal();
            }
        });
    }

    // Skills Programs Logic
    const skillItems = document.querySelectorAll('.skill-item');
    const skillsModal = document.getElementById('skills-modal');
    const closeSkillsModalBtn = document.getElementById('close-skills-modal');
    const closeSkillsBtnBottom = document.getElementById('close-skills-btn-bottom');
    const skillsModalTitle = document.getElementById('skills-modal-title');
    const skillsModalContent = document.getElementById('skills-modal-content');

    const skillsData = {
        'مهارات التواصل والتفاعل': [
            'برنامج تنمية التواصل البصري',
            'تدريبات الانتباه المشترك',
            'استخدام الإيماءات في التواصل',
            'التدريب على نظام بيكس (PECS)'
        ],
        'مهارات اللغة والكلام': [
            'برنامج تحفيز النطق الأول',
            'تصحيح مخارج الحروف (اللثغات)',
            'زيادة الحصيلة اللغوية الاستقبالية',
            'تكوين جمل بسيطة (من كلمتين إلى 3 كلمات)'
        ],
        'المهارات الأكاديمية': [
            'برنامج صعوبات القراءة (الديسلكسيا)',
            'تدريبات ما قبل الكتابة (مسك القلم)',
            'تعلم مفاهيم الأرقام والكميات',
            'التمييز السمعي والبصري للحروف'
        ],
        'المهارات الحياتية': [
            'التدريب على استخدام الحمام',
            'مهارات ارتداء وخلع الملابس',
            'برنامج الاستقلالية في تناول الطعام',
            'العناية بالنظافة الشخصية'
        ],
        'المهارات الحركية': [
            'تنمية العضلات الدقيقة (تآزر بصري حركي)',
            'تنمية العضلات الكبرى (التوازن والمشي)',
            'تدريبات التآزر الحركي المزدوج',
            'ألعاب التناسق الحركي بالكرة'
        ],
        'برامج تعديل السلوك': [
            'تقليل نوبات الغضب والعدوانية',
            'علاج السلوك النمطي (الرفرفة، الاهتزاز)',
            'تدريبات الجلوس في المكان (زيادة الانتباه)',
            'نظام التعزيز الرمزي (الاقتصاد الرمزي)'
        ]
    };

    if (skillsModal) {
        const closeSkillsModal = () => {
            skillsModal.style.display = 'none';
        };

        if (closeSkillsModalBtn) closeSkillsModalBtn.addEventListener('click', closeSkillsModal);
        if (closeSkillsBtnBottom) closeSkillsBtnBottom.addEventListener('click', closeSkillsModal);
        
        skillsModal.addEventListener('click', (e) => {
            if (e.target === skillsModal) {
                closeSkillsModal();
            }
        });

        skillItems.forEach(item => {
            item.addEventListener('click', () => {
                const titleSpan = item.querySelector('span');
                if (!titleSpan) return;
                
                const title = titleSpan.innerText;
                const iconHtml = item.querySelector('i') ? item.querySelector('i').outerHTML : '';
                
                skillsModalTitle.innerHTML = `${title} ${iconHtml}`;
                
                const itemsList = skillsData[title] || ['لا توجد برامج متاحة حالياً'];
                
                skillsModalContent.innerHTML = '';
                itemsList.forEach((text, index) => {
                    const div = document.createElement('div');
                    div.style.padding = '1rem';
                    div.style.backgroundColor = 'var(--bg-color)';
                    div.style.borderRadius = '8px';
                    div.style.borderRight = '4px solid var(--primary-color)';
                    div.style.fontSize = '1rem';
                    div.style.fontWeight = '600';
                    div.style.color = 'var(--secondary-color)';
                    div.style.display = 'flex';
                    div.style.alignItems = 'center';
                    div.style.gap = '1rem';
                    
                    const numBadge = document.createElement('span');
                    numBadge.innerText = index + 1;
                    numBadge.style.backgroundColor = 'var(--primary-light)';
                    numBadge.style.color = 'var(--primary-color)';
                    numBadge.style.width = '24px';
                    numBadge.style.height = '24px';
                    numBadge.style.display = 'flex';
                    numBadge.style.alignItems = 'center';
                    numBadge.style.justifyContent = 'center';
                    numBadge.style.borderRadius = '50%';
                    numBadge.style.fontSize = '0.85rem';
                    
                    div.appendChild(numBadge);
                    div.appendChild(document.createTextNode(text));
                    skillsModalContent.appendChild(div);
                });

                skillsModal.style.display = 'flex';
            });
        });
    }

    // Special Ed Library Logic
    const libItems = document.querySelectorAll('.lib-item');
    const libraryModal = document.getElementById('library-modal');
    const closeLibraryModalBtn = document.getElementById('close-library-modal');
    const closeLibraryBtnBottom = document.getElementById('close-library-btn-bottom');
    const libraryModalTitle = document.getElementById('library-modal-title');
    const libraryModalContent = document.getElementById('library-modal-content');

    const libraryData = {
        'كتب ومراجع PDF': [
            { title: 'الدليل التشخيصي للاضطرابات النمائية', size: '2.4 MB' },
            { title: 'استراتيجيات تعديل السلوك للأطفال', size: '1.8 MB' },
            { title: 'دليل النطق والتخاطب الشامل', size: '3.1 MB' },
            { title: 'أنشطة مونتيسوري لذوي الاحتياجات', size: '5.6 MB' }
        ],
        'خطط علاجية جاهزة': [
            { title: 'خطة تأهيل طفل توحد (3-5 سنوات)', size: '1.2 MB' },
            { title: 'خطة علاج التلعثم (أسبوعية)', size: '0.8 MB' },
            { title: 'برنامج تدخل مبكر لمتلازمة داون', size: '1.5 MB' },
            { title: 'نموذج خطة تربوية فردية (فارغ)', size: '0.5 MB' }
        ],
        'برامج تدريبية متكاملة': [
            { title: 'برنامج لوفاس (النسخة المعربة)', size: '4.2 MB' },
            { title: 'دليل برنامج تيتش (TEACCH)', size: '3.8 MB' },
            { title: 'برنامج هيلب (HELP) للتقييم', size: '2.9 MB' }
        ],
        'نماذج تقييم ومقاييس': [
            { title: 'استمارة تقييم كارز (CARS)', size: '0.9 MB' },
            { title: 'مقياس جيليام للتوحد', size: '1.1 MB' },
            { title: 'استمارة دراسة حالة شاملة', size: '0.7 MB' },
            { title: 'مقياس الفاينلاند للسلوك التكيفي', size: '1.4 MB' }
        ],
        'دراسات حالة لكل فئة': [
            { title: 'دراسة حالة: اضطراب فرط الحركة وتشتت الانتباه', size: '1.5 MB' },
            { title: 'دراسة حالة: تأخر لغوي ناتج عن حرمان بيئي', size: '1.3 MB' },
            { title: 'دراسة حالة: طيف توحد مدمج في مدرسة', size: '1.8 MB' }
        ]
    };

    if (libraryModal) {
        const closeLibraryModal = () => {
            libraryModal.style.display = 'none';
        };

        if (closeLibraryModalBtn) closeLibraryModalBtn.addEventListener('click', closeLibraryModal);
        if (closeLibraryBtnBottom) closeLibraryBtnBottom.addEventListener('click', closeLibraryModal);
        
        const openRefsBtn = document.getElementById('open-refs-btn');
        if (openRefsBtn) {
            openRefsBtn.addEventListener('click', () => {
                libraryModalTitle.innerHTML = `<i data-lucide="book-open" style="color: var(--primary-color);"></i> المراجع والدراسات`;
                const itemsList = libraryData['كتب ومراجع PDF'] || [];
                libraryModalContent.innerHTML = '';
                
                // Reuse the rendering logic below for refs
                itemsList.forEach((file) => {
                    const div = document.createElement('div');
                    div.style.padding = '1rem';
                    div.style.backgroundColor = 'var(--bg-color)';
                    div.style.borderRadius = '8px';
                    div.style.border = '1px solid var(--border-color)';
                    div.style.display = 'flex';
                    div.style.alignItems = 'center';
                    div.style.justifyContent = 'space-between';
                    div.style.gap = '1rem';
                    div.style.cursor = 'pointer';
                    div.style.transition = 'all 0.2s ease';
                    
                    div.onmouseover = () => {
                        div.style.borderColor = 'var(--primary-color)';
                        div.style.backgroundColor = 'var(--primary-light)';
                    };
                    div.onmouseout = () => {
                        div.style.borderColor = 'var(--border-color)';
                        div.style.backgroundColor = 'var(--bg-color)';
                    };
                    
                    const leftContent = document.createElement('div');
                    leftContent.style.display = 'flex';
                    leftContent.style.alignItems = 'center';
                    leftContent.style.gap = '1rem';
                    
                    const fileIcon = document.createElement('i');
                    fileIcon.setAttribute('data-lucide', 'file-down');
                    fileIcon.style.color = 'var(--primary-color)';
                    
                    const textContainer = document.createElement('div');
                    textContainer.style.display = 'flex';
                    textContainer.style.flexDirection = 'column';
                    
                    const titleEl = document.createElement('span');
                    titleEl.innerText = file.title;
                    titleEl.style.fontWeight = '700';
                    titleEl.style.color = 'var(--secondary-color)';
                    
                    const sizeEl = document.createElement('span');
                    sizeEl.innerText = file.size ? `حجم الملف: ${file.size}` : '';
                    sizeEl.style.fontSize = '0.8rem';
                    sizeEl.style.color = 'var(--gray-text)';
                    
                    textContainer.appendChild(titleEl);
                    if (file.size) textContainer.appendChild(sizeEl);
                    
                    leftContent.appendChild(fileIcon);
                    leftContent.appendChild(textContainer);
                    
                    const downloadBtn = document.createElement('button');
                    downloadBtn.className = 'btn btn-outline btn-sm';
                    downloadBtn.innerText = 'تحميل';
                    downloadBtn.onclick = (e) => {
                        e.stopPropagation();
                        downloadBtn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i>';
                        lucide.createIcons();
                        setTimeout(() => {
                            downloadBtn.innerText = 'تم التحميل';
                            downloadBtn.classList.remove('btn-outline');
                            downloadBtn.style.backgroundColor = 'var(--success-color)';
                            downloadBtn.style.color = 'white';
                            downloadBtn.style.borderColor = 'var(--success-color)';
                        }, 1000);
                    };
                    
                    div.appendChild(leftContent);
                    if (file.size) div.appendChild(downloadBtn);
                    
                    libraryModalContent.appendChild(div);
                });
                lucide.createIcons();
                libraryModal.style.display = 'flex';
            });
        }
        
        libraryModal.addEventListener('click', (e) => {
            if (e.target === libraryModal) {
                closeLibraryModal();
            }
        });

        libItems.forEach(item => {
            item.addEventListener('click', () => {
                const titleSpan = item.querySelector('span');
                if (!titleSpan) return;
                
                const title = titleSpan.innerText;
                const iconHtml = item.querySelector('i') ? item.querySelector('i').outerHTML : '';
                
                libraryModalTitle.innerHTML = `${iconHtml} ${title}`;
                
                const itemsList = libraryData[title] || [{ title: 'لا توجد ملفات متاحة حالياً', size: '' }];
                
                libraryModalContent.innerHTML = '';
                itemsList.forEach((file) => {
                    const div = document.createElement('div');
                    div.style.padding = '1rem';
                    div.style.backgroundColor = 'var(--bg-color)';
                    div.style.borderRadius = '8px';
                    div.style.border = '1px solid var(--border-color)';
                    div.style.display = 'flex';
                    div.style.alignItems = 'center';
                    div.style.justifyContent = 'space-between';
                    div.style.gap = '1rem';
                    div.style.cursor = 'pointer';
                    div.style.transition = 'all 0.2s ease';
                    
                    div.onmouseover = () => {
                        div.style.borderColor = 'var(--primary-color)';
                        div.style.backgroundColor = 'var(--primary-light)';
                    };
                    div.onmouseout = () => {
                        div.style.borderColor = 'var(--border-color)';
                        div.style.backgroundColor = 'var(--bg-color)';
                    };
                    
                    const leftContent = document.createElement('div');
                    leftContent.style.display = 'flex';
                    leftContent.style.alignItems = 'center';
                    leftContent.style.gap = '1rem';
                    
                    const fileIcon = document.createElement('i');
                    fileIcon.setAttribute('data-lucide', 'file-down');
                    fileIcon.style.color = 'var(--primary-color)';
                    
                    const textContainer = document.createElement('div');
                    textContainer.style.display = 'flex';
                    textContainer.style.flexDirection = 'column';
                    
                    const titleEl = document.createElement('span');
                    titleEl.innerText = file.title;
                    titleEl.style.fontWeight = '700';
                    titleEl.style.color = 'var(--secondary-color)';
                    
                    const sizeEl = document.createElement('span');
                    sizeEl.innerText = file.size ? `حجم الملف: ${file.size}` : '';
                    sizeEl.style.fontSize = '0.8rem';
                    sizeEl.style.color = 'var(--gray-text)';
                    
                    textContainer.appendChild(titleEl);
                    if (file.size) textContainer.appendChild(sizeEl);
                    
                    leftContent.appendChild(fileIcon);
                    leftContent.appendChild(textContainer);
                    
                    const downloadBtn = document.createElement('button');
                    downloadBtn.className = 'btn btn-outline btn-sm';
                    downloadBtn.innerText = 'تحميل';
                    downloadBtn.onclick = (e) => {
                        e.stopPropagation();
                        downloadBtn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i>';
                        lucide.createIcons();
                        setTimeout(() => {
                            downloadBtn.innerText = 'تم التحميل';
                            downloadBtn.classList.remove('btn-outline');
                            downloadBtn.style.backgroundColor = 'var(--success-color)';
                            downloadBtn.style.color = 'white';
                            downloadBtn.style.borderColor = 'var(--success-color)';
                        }, 1000);
                    };
                    
                    div.appendChild(leftContent);
                    if (file.size) div.appendChild(downloadBtn);
                    
                    libraryModalContent.appendChild(div);
                });

                lucide.createIcons();
                libraryModal.style.display = 'flex';
            });
        });
    }

    // View All Buttons Logic
    const openAllActivitiesBtn = document.getElementById('open-all-activities-btn');
    if (openAllActivitiesBtn && activityModal) {
        openAllActivitiesBtn.addEventListener('click', () => {
            activityModalTitle.innerText = 'جميع الأنشطة';
            activityModalContent.innerHTML = '';
            Object.values(activityData).flat().forEach(text => {
                const div = document.createElement('div');
                div.style.padding = '2rem 1rem';
                div.style.backgroundColor = 'var(--bg-color)';
                div.style.borderRadius = '12px';
                div.style.fontSize = '1.2rem';
                div.style.fontWeight = 'bold';
                div.style.color = 'var(--secondary-color)';
                div.style.display = 'flex';
                div.style.alignItems = 'center';
                div.style.justifyContent = 'center';
                div.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';
                div.style.cursor = 'pointer';
                div.style.transition = 'all 0.2s ease';
                div.onmouseover = () => {
                    div.style.transform = 'translateY(-5px)';
                    div.style.boxShadow = '0 8px 15px rgba(0,0,0,0.1)';
                };
                div.onmouseout = () => {
                    div.style.transform = 'translateY(0)';
                    div.style.boxShadow = '0 2px 5px rgba(0,0,0,0.05)';
                };
                div.innerText = text;
                activityModalContent.appendChild(div);
            });
            activityModal.style.display = 'flex';
        });
    }

    const openAllSkillsBtn = document.getElementById('open-all-skills-btn');
    if (openAllSkillsBtn && skillsModal) {
        openAllSkillsBtn.addEventListener('click', () => {
            skillsModalTitle.innerHTML = 'جميع البرامج';
            skillsModalContent.innerHTML = '';
            Object.values(skillsData).flat().forEach((text, index) => {
                const div = document.createElement('div');
                div.style.padding = '1rem';
                div.style.backgroundColor = 'var(--bg-color)';
                div.style.borderRadius = '8px';
                div.style.borderRight = '4px solid var(--primary-color)';
                div.style.fontSize = '1rem';
                div.style.fontWeight = '600';
                div.style.color = 'var(--secondary-color)';
                div.style.display = 'flex';
                div.style.alignItems = 'center';
                div.style.gap = '1rem';
                
                const numBadge = document.createElement('span');
                numBadge.innerText = index + 1;
                numBadge.style.backgroundColor = 'var(--primary-light)';
                numBadge.style.color = 'var(--primary-color)';
                numBadge.style.width = '24px';
                numBadge.style.height = '24px';
                numBadge.style.display = 'flex';
                numBadge.style.alignItems = 'center';
                numBadge.style.justifyContent = 'center';
                numBadge.style.borderRadius = '50%';
                numBadge.style.fontSize = '0.85rem';
                
                div.appendChild(numBadge);
                div.appendChild(document.createTextNode(text));
                skillsModalContent.appendChild(div);
            });
            skillsModal.style.display = 'flex';
        });
    }

    const openAllLibraryBtn = document.getElementById('open-all-library-btn');
    if (openAllLibraryBtn && libraryModal) {
        openAllLibraryBtn.addEventListener('click', () => {
            libraryModalTitle.innerHTML = `<i data-lucide="bookmark" style="color: var(--primary-color);"></i> جميع المراجع`;
            libraryModalContent.innerHTML = '';
            Object.values(libraryData).flat().forEach((file) => {
                const div = document.createElement('div');
                div.style.padding = '1rem';
                div.style.backgroundColor = 'var(--bg-color)';
                div.style.borderRadius = '8px';
                div.style.border = '1px solid var(--border-color)';
                div.style.display = 'flex';
                div.style.alignItems = 'center';
                div.style.justifyContent = 'space-between';
                div.style.gap = '1rem';
                div.style.cursor = 'pointer';
                div.style.transition = 'all 0.2s ease';
                
                div.onmouseover = () => {
                    div.style.borderColor = 'var(--primary-color)';
                    div.style.backgroundColor = 'var(--primary-light)';
                };
                div.onmouseout = () => {
                    div.style.borderColor = 'var(--border-color)';
                    div.style.backgroundColor = 'var(--bg-color)';
                };
                
                const leftContent = document.createElement('div');
                leftContent.style.display = 'flex';
                leftContent.style.alignItems = 'center';
                leftContent.style.gap = '1rem';
                
                const fileIcon = document.createElement('i');
                fileIcon.setAttribute('data-lucide', 'file-down');
                fileIcon.style.color = 'var(--primary-color)';
                
                const textContainer = document.createElement('div');
                textContainer.style.display = 'flex';
                textContainer.style.flexDirection = 'column';
                
                const titleEl = document.createElement('span');
                titleEl.innerText = file.title;
                titleEl.style.fontWeight = '700';
                titleEl.style.color = 'var(--secondary-color)';
                
                const sizeEl = document.createElement('span');
                sizeEl.innerText = file.size ? `حجم الملف: ${file.size}` : '';
                sizeEl.style.fontSize = '0.8rem';
                sizeEl.style.color = 'var(--gray-text)';
                
                textContainer.appendChild(titleEl);
                if (file.size) textContainer.appendChild(sizeEl);
                
                leftContent.appendChild(fileIcon);
                leftContent.appendChild(textContainer);
                
                const downloadBtn = document.createElement('button');
                downloadBtn.className = 'btn btn-outline btn-sm';
                downloadBtn.innerText = 'تحميل';
                downloadBtn.onclick = (e) => {
                    e.stopPropagation();
                    downloadBtn.innerHTML = '<i data-lucide="loader" class="animate-spin"></i>';
                    lucide.createIcons();
                    setTimeout(() => {
                        downloadBtn.innerText = 'تم التحميل';
                        downloadBtn.classList.remove('btn-outline');
                        downloadBtn.style.backgroundColor = 'var(--success-color)';
                        downloadBtn.style.color = 'white';
                        downloadBtn.style.borderColor = 'var(--success-color)';
                    }, 1000);
                };
                
                div.appendChild(leftContent);
                if (file.size) div.appendChild(downloadBtn);
                
                libraryModalContent.appendChild(div);
            });
            lucide.createIcons();
            libraryModal.style.display = 'flex';
        });
    }
});
