// ข้อมูลจาก Resume — แก้ไขข้อมูลเพิ่มเติมได้ในไฟล์นี้
// วันที่ประสบการณ์และรายละเอียดทักษะที่ไม่ระบุใน Resume เว้นว่างไว้
const profile = {
    name: {
        th: "นายอังครินทร์ แซะโต",
        en: "Angharin Saeto"
    },
    role: {
        th: "นักศึกษาสาขาเทคโนโลยีธุรกิจดิจิทัล",
        en: "Digital Business Technology Student"
    },
    intro: {
        th: "สนใจการพัฒนาเว็บไซต์ที่ใช้งานง่าย และพร้อมเรียนรู้เทคโนโลยีใหม่ ๆ",
        en: "Interested in creating user-friendly websites and learning new technologies."
    },
    about: {
        th: "นักศึกษาสาขาเทคโนโลยีธุรกิจดิจิทัลที่มีความรู้และทักษะด้านการพัฒนาเว็บไซต์ด้วย HTML, CSS และ JavaScript มีประสบการณ์จากการพัฒนาโครงงานเว็บไซต์ สามารถออกแบบและพัฒนาเว็บไซต์ที่ใช้งานง่าย รองรับความต้องการของผู้ใช้ และมุ่งมั่นพัฒนาทักษะเพื่อเติบโตในสายอาชีพด้านเทคโนโลยี\n\nสนใจฝึกงานระหว่างเดือนเมษายน 2570 – กุมภาพันธ์ 2571",
        en: "Digital Business Technology student with knowledge of web development using HTML, CSS, and JavaScript, gained through academic projects. Interested in creating user-friendly websites that meet users’ needs. Eager to learn new technologies, develop technical skills, and grow professionally in technology.\n\nInternship period: April 2027 – February 2028."
    },
    photo: "assets/images/profile.jpg",
    email: "angsae20@gmail.com",
    phone: "063-4240144",
    github: "https://github.com/angkharin",
    linkedin: "",
    education: [
        {
            date: "2026 – Present",
            title: {
                th: "ปริญญาตรี เทคโนโลยีบัณฑิต (ทล.บ.)",
                en: "Bachelor of Technology (B.Tech.)"
            },
            detail: {
                th: "วิทยาลัยเทคนิคจันทบุรี\nสาขาเทคโนโลยีธุรกิจดิจิทัล\nเกรดเฉลี่ยสะสม (GPA): 3.93",
                en: "Chanthaburi Technical College\nDigital Business Technology\nCumulative GPA: 3.93"
            }
        },
        {
            date: "2024 – 2025",
            title: {
                th: "ประกาศนียบัตรวิชาชีพชั้นสูง (ปวส.)",
                en: "Higher Vocational Certificate"
            },
            detail: {
                th: "วิทยาลัยเทคนิคจันทบุรี\nสาขาเทคโนโลยีธุรกิจดิจิทัล\nเกรดเฉลี่ยสะสม (GPA): 3.93",
                en: "Chanthaburi Technical College\nDigital Business Technology\nCumulative GPA: 3.93"
            }
        },
        {
            date: "2021 – 2023",
            title: {
                th: "ประกาศนียบัตรวิชาชีพ (ปวช.)",
                en: "Vocational Certificate"
            },
            detail: {
                th: "วิทยาลัยเทคนิคจันทบุรี\nสาขาคอมพิวเตอร์ธุรกิจ (MEP)\nเกรดเฉลี่ยสะสม (GPA): 3.91",
                en: "Chanthaburi Technical College\nBusiness Computer (MEP)\nCumulative GPA: 3.91"
            }
        }
    ],
    
skills: [
    {
        title: "HTML",

        detail: {
            th: "สร้างโครงสร้างและจัดองค์ประกอบเนื้อหาของเว็บไซต์",
            en: "Create website structures and organize web content."
        }
    },

    {
        title: "CSS",

        detail: {
            th: "ออกแบบ ตกแต่ง และจัดวางองค์ประกอบของเว็บไซต์",
            en: "Design, style, and arrange website elements."
        }
    },

    {
        title: "JavaScript",

        detail: {
            th: "พัฒนาฟังก์ชันการทำงานและการโต้ตอบกับผู้ใช้งานบนเว็บไซต์",
            en: "Develop website functionality and user interactions."
        }
    },

    {
        title: "React",

        detail: {
            th: "มีความรู้พื้นฐานเกี่ยวกับ Components, JSX, State, Events และ Dynamic Rendering",
            en: "Basic knowledge of Components, JSX, State, Events, and Dynamic Rendering."
        }
    }
],

    tools: [
        "Visual Studio Code"
    ],
    softSkills: {
        th: "การทำงานเป็นทีม • การแก้ปัญหา • การบริหารเวลาและการปรับตัว • ความใส่ใจในรายละเอียด • การคิดวิเคราะห์\n\nภาษา: ไทย (ภาษาแม่), อังกฤษ (พื้นฐาน), จีน (พื้นฐานด้านการฟังและการพูด)",
        en: "Teamwork • Problem-solving • Time management and adaptability • Attention to detail • Analytical thinking\n\nLanguages: Thai (Native), English (Basic), Chinese (Basic listening and speaking)"
    },
    experience: [
        {
            date: "",
            title: {
                th: "การไฟฟ้าส่วนภูมิภาค (PEA) จังหวัดจันทบุรี",
                en: "Provincial Electricity Authority (PEA), Chanthaburi"
            },
            detail: {
                th: "งานสนับสนุนด้านเทคนิคและเทคโนโลยีสารสนเทศ\n• ตรวจสอบและแก้ไขปัญหาคอมพิวเตอร์ เครื่องพิมพ์ และ UPS\n• สนับสนุนการตั้งค่าเครือข่ายและระบบประชุมทางไกล\n• จัดทำคู่มือด้านเทคนิคและจัดการข้อมูลผ่าน Google Sheets",
                en: "Technical Support & IT Operations\n• Troubleshot computer, printer, and UPS issues.\n• Supported network configuration and video conference systems.\n• Created technical manuals and managed data using Google Sheets."
            }
        },
        {
            date: "",
            title: {
                th: "ประสบการณ์ทำงานพาร์ตไทม์ (Lotus’s และ KFC)",
                en: "Part-time Work Experience (Lotus’s & KFC)"
            },
            detail: {
                th: "• พัฒนาทักษะการสื่อสารผ่านการบริการลูกค้าและงานแคชเชียร์\n• พัฒนาการบริหารเวลาและความถูกต้องในการจัดเตรียมคำสั่งซื้อออนไลน์\n• พัฒนาการทำงานเป็นทีมและการจัดระบบงานภายในร้านค้าและห้องครัว",
                en: "• Developed communication skills through customer service and cashier operations.\n• Improved time management and accuracy through online order preparation.\n• Strengthened teamwork and organizational skills through store and kitchen operations."
            }
        },
        {
            date: "",
            title: {
                th: "วิทยาลัยเทคนิคจันทบุรี — งานธุรการและการจัดการข้อมูล",
                en: "Chanthaburi Technical College — Administrative & Data Management"
            },
            detail: {
                th: "• ดูแลข้อมูลการลงทะเบียนและการสมัครเรียน\n• จัดระบบและดูแลเอกสารนักศึกษาและข้อมูลทางการศึกษา\n• สนับสนุนงานธุรการและการจัดทำเอกสาร",
                en: "• Managed student registration and application records.\n• Organized and maintained student documents and academic records.\n• Provided administrative and document support."
            }
        },
        {
            date: "",
            title: {
                th: "ประธานชมรมวิชาชีพเทคโนโลยีธุรกิจดิจิทัล (อวท.)",
                en: "Leadership & Organizational Experience (AFT)"
            },
            detail: {
                th: "• จัดกิจกรรมนักศึกษาและประสานงานการแข่งขันทักษะวิชาชีพ\n• จัดเตรียมเอกสารการแข่งขันและสนับสนุนการดำเนินกิจกรรม",
                en: "• Served as President of the Digital Business Technology Department.\n• Organized student activities and coordinated vocational skills competitions.\n• Prepared competition documentation and supported event operations."
            }
        }
    ],

    // ผลงาน 2 รายการ (image = รูป, demo = เว็บ, code = GitHub)
    projects: [
    {
        title: {
            th: "Review Movie & Series",
            en: "Review Movie & Series"
        },
        summary: {
            th: "เว็บไซต์นำเสนอข้อมูลและรีวิวภาพยนตร์และซีรีส์",
            en: "A website presenting movie and series information and reviews."
        },
        detail: {
            th: "ผลงานโครงการระหว่างเรียน ภาคเรียนที่ 1 ปีการศึกษา 2566 วิทยาลัยเทคนิคจันทบุรี เน้นการจัดวางเนื้อหาและการออกแบบเว็บไซต์เพื่อให้เข้าถึงข้อมูลได้สะดวก",
            en: "An academic project completed in the first semester of 2023 at Chanthaburi Technical College, focusing on content organization and accessible website design."
        },
        stack: ["HTML", "CSS"],
        image: "assets/images/projects/project-series.png",
        demo: "https://seriers.vercel.app/",
        code: "https://github.com/angkharin/seriers"
    },
    {
        title: {
            th: "FlexiCalc — เครื่องคิดเลขอเนกประสงค์",
            en: "FlexiCalc — Multipurpose Calculator"
        },
        summary: {
            th: "เว็บไซต์เครื่องคิดเลขทั่วไป เครื่องคิดเลขวิทยาศาสตร์ และการแปลงหน่วย",
            en: "A web-based calculator for standard and scientific calculations and unit conversions."
        },
        detail: {
            th: "พัฒนาเว็บไซต์เครื่องคิดเลขด้วย HTML, CSS และ JavaScript รองรับการคำนวณทั่วไปและวิทยาศาสตร์ การแปลงหน่วย การปรับแต่งธีม และการบันทึกประวัติการคำนวณด้วย LocalStorage",
            en: "Developed using HTML, CSS, and JavaScript, with standard and scientific calculations, unit conversions, customizable themes, and calculation history stored using LocalStorage."
        },
        stack: ["HTML", "CSS", "JavaScript", "LocalStorage"],
        image: "assets/images/projects/flexicalc.png",
        demo: "https://flexi-calc.vercel.app/",
        code: "https://github.com/angkharin/FlexiCalc"
    }
],

    // เกียรติบัตร 6 ใบ (image = ที่อยู่รูปภาพ)
    certificates: [
        {
            title: {
                th: "เริ่มต้นสร้างและแสดงเนื้อหาของเว็บไซต์ด้วย HTML",
                en: "Getting Started with HTML: Creating and Displaying Website Content"
            },
            detail: {
                th: "FutureSkill | 12 สิงหาคม 2569",
                en: "FutureSkill | 12 August 2026"
            },
            image: "assets/images/certificates/html.png"
        },
        {
            title: {
                th: "ปรับแต่งและจัดวางสไตล์ของเว็บไซต์ด้วย CSS",
                en: "Website Styling and Layout with CSS"
            },
            detail: {
                th: "FutureSkill | 13 สิงหาคม 2569",
                en: "FutureSkill | 13 August 2026"
            },
            image: "assets/images/certificates/css.png"
        },
        {
            title: {
                th: "Basic JavaScript for Frontend Developer",
                en: "Basic JavaScript for Frontend Developer"
            },
            detail: {
                th: "FutureSkill | 13 ตุลาคม 2569",
                en: "FutureSkill | 13 October 2026"
            },
            image: "assets/images/certificates/javascript.png"
        },
        {
            title: {
                th: "Basic React 1: ความรู้พื้นฐานสำหรับ Components และ JSX",
                en: "Basic React 1: Components and JSX Fundamentals"
            },
            detail: {
                th: "FutureSkill | 20 ตุลาคม 2569",
                en: "FutureSkill | 20 October 2026"
            },
            image: "assets/images/certificates/react-1.png"
        },
        {
            title: {
                th: "Basic React 2: การจัดการ State และ Events",
                en: "Basic React 2: Managing State and Events"
            },
            detail: {
                th: "FutureSkill | 21 ตุลาคม 2569",
                en: "FutureSkill | 21 October 2026"
            },
            image: "assets/images/certificates/react-2.png"
        },
        {
            title: {
                th: "Basic React 3: การแสดงผลตามข้อมูลมีการเปลี่ยนแปลง (Dynamic rendering)",
                en: "Basic React 3: Dynamic Rendering"
            },
            detail: {
                th: "FutureSkill | 23 ตุลาคม 2569",
                en: "FutureSkill | 23 October 2026"
            },
            image: "assets/images/certificates/react-3.png"
        }
    ],
};
