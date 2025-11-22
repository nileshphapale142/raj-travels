import kashiYatra from "@/assets/kashi-yatra.jpg";
import badrinathKedarnath from "@/assets/badrinath-kedarnath.jpg";
import mahakumbhImage from "@/assets/mahakumbh-2025.png";
import prayagrajAyodhyaImage from "@/assets/prayagraj-ayodhya-varanasi.png";
import prayagrajChitrakootImage from "@/assets/prayagraj-chitrakoot.png";
import { StaticImageData } from "next/image";

export interface PackageData {
    id: string;
    title: string;
    subtitle: string;
    image: StaticImageData;
    duration: string;
    days: string;
    startCity: string;
    endCity: string;
    tripType: string;
    description: string;
    itinerary: {
        day: string;
        activities: string[];
    }[];
    category: 'mahakumbh' | 'pilgrimage';
}

export const packages: PackageData[] = [
    {
        id: "kashi-yatra",
        title: "Kashi Yatra",
        subtitle: "Varanasi - Ayodhya - Prayagraj - Bodhgaya",
        image: kashiYatra,
        duration: "1 NIGHT 2 DAYS",
        days: "2 Days",
        startCity: "VARANASI",
        endCity: "VARANASI",
        tripType: "ROAD TRIP",
        description: "Give yourself a delightful treat of spirituality in Varanasi. Often reckoned amongst the world's oldest cities, Varanasi is bliss for every traveller who wishes to learn about Hindu religion along with the culture and traditions. Our Varanasi pilgrimage tour covers all the popular religious sites that cannot be missed while vacationing in Varanasi. Vishwanath Temple, Annapurna Temple, Sankat Mochan, Manas Mandir and Bharat Mata Mandir are some famous religious sites in Varanasi that you will visit on this amazing excursion. Besides, the key highlight of the entire expedition is the much famous evening Ganga Aarti that happens on the ghats of River Ganges.",
        itinerary: [
            {
                day: "Day 01",
                activities: [
                    "Your wonderful Varanasi tour will start with your arrival at the Varanasi airport/railway station (whichever of your choice).",
                    "At the airport/station, you will be greeted by our representative.",
                    "After getting freshened up, you will be served with a delectable lunch at the hotel.",
                    "Followed by lunch, you will be taken on a sightseeing tour of Varanasi.",
                    "On the tour, you will visit some top tourist attractions of Varanasi like Annapurna Temple, Vishwanath Temple, Sankat Mochan (Hanuman Temple), Bharat Mata Temple, Banaras Hindu University (BHU) and Manas Mandir.",
                    "After the sightseeing tour, in the evening, be ready to witness a surreal sight of Ganga Aarti on the banks of River Ganges.",
                    "Visit BANARAS Station. The newly transformed station now has 8 platforms including a second entry PF, which is truly world-class. It has a spacious waiting area, circulating area, booking/reservation office, cafeteria, food court, waiting rooms and more. The station also has AC lounge, non-AC retiring rooms and dormitories.",
                    "For dinner and overnight stay, you will be taken back to the same hotel."
                ]
            },
            {
                day: "Day 02",
                activities: [
                    "The day will start early with an early morning boat ride on the waters of River Ganges.",
                    "This boat ride allows you to relish the beautiful sights of people offering water to Sun God along with taking a holy dip in the water of the river.",
                    "Through the boat ride, you will also be taken to all the popular Ghats of Varanasi.",
                    "After returning to the hotel, you will be served with a delicious breakfast.",
                    "Post breakfast, be ready to go out for another Varanasi sightseeing tour.",
                    "On the tour, visit the much famous village of Sarnath.",
                    "It's the place where Lord Buddha delivered his first sermon to his disciples. In the village, you will explore Buddha temples, the Dhamekha stupa, Chaukhandi stupa and the archaeological museum.",
                    "Thereafter, in the evening, you will be transferred to the airport/railway station. Upon arrival, board your flight/train back home."
                ]
            }
        ],
        category: 'pilgrimage'
    },
    {
        id: "badrinath-kedarnath",
        title: "Badrinath-Kedarnath",
        subtitle: "Chardham Yatra",
        image: badrinathKedarnath,
        duration: "5 NIGHTS 6 DAYS",
        days: "6 Days",
        startCity: "HARIDWAR",
        endCity: "HARIDWAR",
        tripType: "ROAD TRIP",
        description: "Embark on a sacred journey to the Char Dham, visiting the holy shrines of Badrinath and Kedarnath nestled in the Himalayas. Experience divine spirituality and breathtaking mountain landscapes on this pilgrimage tour.",
        itinerary: [
            {
                day: "Day 01",
                activities: [
                    "Arrival at Haridwar railway station/airport.",
                    "Transfer to Barkot via Mussoorie.",
                    "En route visit Kempty Falls.",
                    "Check-in at hotel in Barkot.",
                    "Overnight stay at Barkot."
                ]
            },
            {
                day: "Day 02",
                activities: [
                    "Early morning drive to Yamunotri temple.",
                    "Trek or take pony/doli ride to Yamunotri temple (6 km trek).",
                    "Darshan at Yamunotri temple.",
                    "Return to Barkot.",
                    "Overnight stay at Barkot."
                ]
            }
        ],
        category: 'pilgrimage'
    },
    {
        id: "kumbh-mela-2025",
        title: "Kumbh Mela 2025 - Varanasi",
        subtitle: "3 Nights / 4 Days",
        image: mahakumbhImage,
        duration: "3 NIGHTS 4 DAYS",
        days: "4 Days",
        startCity: "PRAYAGRAJ",
        endCity: "VARANASI",
        tripType: "ROAD TRIP",
        description: "Experience the world's largest religious gathering at Mahakumbh 2025 in Prayagraj. Witness the sacred confluence of rivers, participate in holy rituals, and immerse yourself in spiritual awakening at this once-in-12-years event.",
        itinerary: [
            {
                day: "Day 01",
                activities: [
                    "Arrival at Prayagraj airport/railway station.",
                    "Transfer to Mahakumbh venue.",
                    "Check-in at camp/hotel.",
                    "Evening visit to Triveni Sangam.",
                    "Witness the evening Ganga Aarti.",
                    "Overnight stay at Prayagraj."
                ]
            },
            {
                day: "Day 02",
                activities: [
                    "Early morning holy dip at Sangam during auspicious time.",
                    "Visit various akharas and sadhus.",
                    "Explore the Kumbh Mela grounds.",
                    "Attend spiritual discourses.",
                    "Visit Anand Bhavan and Allahabad Fort.",
                    "Overnight stay at Prayagraj."
                ]
            }
        ],
        category: 'mahakumbh'
    },
    {
        id: "prayagraj-ayodhya-varanasi",
        title: "Prayagraj - Ayodhya - Varanasi",
        subtitle: "4 Nights / 5 Days",
        image: prayagrajAyodhyaImage,
        duration: "4 NIGHTS 5 DAYS",
        days: "5 Days",
        startCity: "PRAYAGRAJ",
        endCity: "VARANASI",
        tripType: "ROAD TRIP",
        description: "Explore the spiritual triangle of Uttar Pradesh visiting Prayagraj's holy Sangam, Ayodhya's Ram Janmabhoomi, and Varanasi's ancient ghats. A perfect blend of devotion, culture, and heritage.",
        itinerary: [
            {
                day: "Day 01",
                activities: [
                    "Arrival at Prayagraj.",
                    "Visit Triveni Sangam and take holy dip.",
                    "Visit Hanuman Temple and Anand Bhavan.",
                    "Evening Ganga Aarti at Sangam.",
                    "Overnight stay at Prayagraj."
                ]
            },
            {
                day: "Day 02",
                activities: [
                    "Drive to Ayodhya (3 hours).",
                    "Visit Ram Janmabhoomi Temple.",
                    "Darshan at Hanuman Garhi.",
                    "Visit Kanak Bhawan and Sita Ki Rasoi.",
                    "Evening aarti at Saryu River.",
                    "Overnight stay at Ayodhya."
                ]
            }
        ],
        category: 'mahakumbh'
    },
    {
        id: "prayagraj-chitrakoot-ayodhya-varanasi",
        title: "Prayagraj Chitrakoot Ayodhya Varanasi",
        subtitle: "3 Nights / 4 Days",
        image: prayagrajChitrakootImage,
        duration: "3 NIGHTS 4 DAYS",
        days: "4 Days",
        startCity: "PRAYAGRAJ",
        endCity: "VARANASI",
        tripType: "ROAD TRIP",
        description: "A comprehensive spiritual tour covering four sacred destinations. Experience the divine energy of Prayagraj's Sangam, Chitrakoot's Ram Ghat, Ayodhya's Ram Temple, and Varanasi's eternal ghats.",
        itinerary: [
            {
                day: "Day 01",
                activities: [
                    "Arrival at Prayagraj.",
                    "Visit Triveni Sangam for holy dip.",
                    "Visit Allahabad Fort and Hanuman Temple.",
                    "Drive to Chitrakoot (2.5 hours).",
                    "Check-in at hotel.",
                    "Overnight stay at Chitrakoot."
                ]
            },
            {
                day: "Day 02",
                activities: [
                    "Morning visit to Kamadgiri Temple.",
                    "Visit Ram Ghat and Bharat Milap Temple.",
                    "Visit Hanuman Dhara and Sati Anasuya Ashram.",
                    "Drive to Ayodhya.",
                    "Overnight stay at Ayodhya."
                ]
            }
        ],
        category: 'mahakumbh'
    }
];

export const getPackageById = (id: string): PackageData | undefined => {
    return packages.find(pkg => pkg.id === id);
};

export const getPackagesByCategory = (category: string): PackageData[] => {
    return packages.filter(pkg => pkg.category === category);
};

export const getPackageByName = (name: string): PackageData | undefined => {
    return packages.find(pkg => pkg.id === name);
}