const petData = [
    {
      "id": "1",
      "name": "Whiskers",
      "age": "2 years",
      "location": "Dhaka",
      "category": "Cat",
      "image": "https://i.ibb.co/fz0GJY1d/ef2d0d77-2a14-4aaf-8fe0-18f56772b26b.jpg",
      "description": "Curious and independent, Whiskers loves windowsills and warm laps."
    },
    {
      "id": "2",
      "name": "Buddy",
      "age": "1.5 years",
      "location": "Chittagong",
      "category": "Dog",
      "image": "https://i.ibb.co/d0LLypNs/The-12-Super-Cute-Puppies-Breaking-the-Internet.jpg",
      "description": "Loyal to the bone, Buddy never misses a chance to chase a ball."
    },
    {
      "id": "3",
      "name": "Coco",
      "age": "8 months",
      "location": "Sylhet",
      "category": "Rabbit",
      "image": "https://i.ibb.co/dJt0hcd1/Bunny.jpg",
      "description": "A fluffy little jumper who loves carrots and hide-and-seek."
    },
    {
      "id": "4",
      "name": "Shadow",
      "age": "3 years",
      "location": "Khulna",
      "category": "Cat",
      "image": "https://i.ibb.co/GfxwVg6C/download-4.jpg",
      "description": "Stealthy and smooth, Shadow naps all day and prowls all night."
    },
    {
      "id": "5",
      "name": "Max",
      "age": "4 months",
      "location": "Rajshahi",
      "category": "Dog",
      "image": "https://i.ibb.co/wZCpQx7V/Saint-Bernard.jpg",
      "description": "Max is a hyper pup with a nose for trouble and treats."
    },
    {
      "id": "6",
      "name": "Luna",
      "age": "1 year",
      "location": "Barisal",
      "category": "Rabbit",
      "image": "https://i.ibb.co/pvDdVkq1/puppy.jpg",
      "description": "Quiet and gentle, Luna melts hearts with her big, bright eyes."
    },
    {
      "id": "7",
      "name": "Rocky",
      "age": "5 years",
      "location": "Dhaka",
      "category": "Dog",
      "image": "https://i.ibb.co/wZCpQx7V/Saint-Bernard.jpg",
      "description": "A seasoned guardian with a bark louder than his bite."
    },
    {
      "id": "8",
      "name": "Mittens",
      "age": "6 months",
      "location": "Comilla",
      "category": "Cat",
      "image": "https://i.ibb.co/CpfPFJrb/Ragdoll-Cat-Facts-Ragdoll-Cat-FAQs-Ragdoll-Cat-Information.jpg",
      "description": "This furball thinks every hand is for petting — and every toe is prey."
    },
    {
      "id": "9",
      "name": "Pepper",
      "age": "2.5 years",
      "location": "Mymensingh",
      "category": "Parrot",
      "image": "https://i.ibb.co/LdmW32Yb/e92cda41-0cc2-478e-b660-d2865e3f44f2.jpg",
      "description": "Smart and sassy, Pepper mimics voices and laughs like a villain."
    },
    {
      "id": "10",
      "name": "Bubbles",
      "age": "3 months",
      "location": "Sylhet",
      "category": "Fish",
      "image": "https://i.ibb.co/KpgPyvS6/Lovely-white-wen.jpg",
      "description": "Bubbles swims in style — colorful, calm, and cool as water."
    },
    {
      "id": "11",
      "name": "Ginger",
      "age": "2 years",
      "location": "Khulna",
      "category": "Cat",
      "image": "https://i.ibb.co/8LYjwjF4/Ginger.jpg",
      "description": "Ginger is playful but picky — and always demands belly rubs."
    },
    {
      "id": "12",
      "name": "Bolt",
      "age": "1.2 years",
      "location": "Dhaka",
      "category": "Dog",
      "image": "https://i.ibb.co/7PPc3ty/American-Show-Line-German-Shepherd.jpg",
      "description": "Fast as lightning, Bolt lives to zoom around open fields."
    },
    {
      "id": "13",
      "name": "Fluffy",
      "age": "9 months",
      "location": "Rangpur",
      "category": "Rabbit",
      "image": "https://i.ibb.co/cKGCTFNC/bunny.jpg",
      "description": "Soft and cuddly, Fluffy's ears twitch at every little sound."
    },
    {
      "id": "14",
      "name": "Snow",
      "age": "1 year",
      "location": "Gazipur",
      "category": "Cat",
      "image": "https://i.ibb.co/QFhRdLd4/cat-whitecat-pets.jpg",
      "description": "As white as winter, Snow leaves pawprints on every couch."
    },
    {
      "id": "15",
      "name": "Tiger",
      "age": "4.5 years",
      "location": "Sylhet",
      "category": "Dog",
      "image": "https://i.ibb.co/VYTRPKzv/11-People-Who-Dreamed-of-Having-a-Big-Teddy-Bear-at-Home-So-They-Got-a-Newfoundland-Dog.jpg",
      "description": "Fierce in name only — Tiger is a big softie with a wagging tail."
    },
    {
      "id": "16",
      "name": "Milo",
      "age": "2 months",
      "location": "Rajshahi",
      "category": "Hamster",
      "image": "https://i.ibb.co/tTk1pFB6/77ef1baf-6fb4-40e6-9bb8-ca625371f597.jpg",
      "description": "Tiny paws, big dreams — Milo loves running in circles all night."
    },
    {
      "id": "17",
      "name": "Sky",
      "age": "6 years",
      "location": "Chittagong",
      "category": "Parrot",
      "image": "https://i.ibb.co/LD13kGK3/cute-parrot.jpg",
      "description": "Wise and watchful, Sky chats only when the mood hits right."
    },
    {
      "id": "18",
      "name": "Goldie",
      "age": "1.5 years",
      "location": "Barisal",
      "category": "Fish",
      "image": "https://i.ibb.co/Z6TtvRvg/8aa6740b-7fec-4e4f-b386-cbd13d266d49.jpg",
      "description": "Goldie sparkles under the light — graceful and serene."
    },
    {
      "id": "19",
      "name": "Charlie",
      "age": "3 years",
      "location": "Dhaka",
      "category": "Dog",
      "image": "https://i.ibb.co/G414Zz16/Italian-grayhound-puppy.jpg",
      "description": "Charlie’s a fetch legend and will proudly show off every stick."
    },
    {
      "id": "20",
      "name": "Salem",
      "age": "2.5 years",
      "location": "Khulna",
      "category": "Cat",
      "image": "https://i.ibb.co/MDv9jH5c/d53e0f1a-3c70-47ee-af2d-f765e4ac0618.jpg",
      "description": "Mysterious and moody — Salem is a classic night cat."
    },
    {
      "id": "21",
      "name": "Fuzzball",
      "age": "4 months",
      "location": "Jessore",
      "category": "Rabbit",
      "image": "https://i.ibb.co/7xSsScXx/88274ca8-d28f-476d-97d1-70d9a2b62d39.jpg",
      "description": "Fuzzball lives up to the name — round, fluffy, and adorable."
    },
    {
      "id": "22",
      "name": "Rex",
      "age": "2 years",
      "location": "Mymensingh",
      "category": "Dog",
      "image": "https://i.postimg.cc/63ZKyWjw/Hivlingens-Leah-Svea.jpg",
      "description": "Bold and brave, Rex keeps an eye on everything — and everyone."
    },
    {
      "id": "23",
      "name": "Oreo",
      "age": "1 year",
      "location": "Chittagong",
      "category": "Cat",
      "image": "https://i.ibb.co/qYjQw8hx/Black-white-cat.jpg",
      "description": "Black and white mischief — Oreo’s curiosity never ends."
    },
    {
      "id": "24",
      "name": "Chirpy",
      "age": "11 months",
      "location": "Sylhet",
      "category": "Parrot",
      "image": "https://i.postimg.cc/0Qhp0f0D/Most-Beautiful-Parrots.jpg",
      "description": "Chirpy fills the room with song, chatter, and weird sound effects."
    },
    {
      "id": "25",
      "name": "Blub",
      "age": "7 months",
      "location": "Comilla",
      "category": "Fish",
      "image": "https://i.postimg.cc/gkVTrXGN/2c6a3c2a-e3bc-4a6f-afd7-bbfa32857761.jpg",
      "description": "Small and shy, Blub floats in peace and occasionally stares at you."
    },
    {
      "id": "26",
      "name": "Smokey",
      "age": "5 years",
      "location": "Dhaka",
      "category": "Cat",
      "image": "https://i.ibb.co/VWkB4dtP/10-mimot.jpg",
      "description": "Smokey runs the household — or at least thinks they do."
    },
    {
      "id": "27",
      "name": "Hunter",
      "age": "3.5 years",
      "location": "Rangamati",
      "category": "Dog",
      "image": "https://i.postimg.cc/tTgjNd4q/Canis-lupus-dingo.jpg",
      "description": "Hunter tracks squirrels, birds, and imaginary intruders."
    },
    {
      "id": "28",
      "name": "Cloud",
      "age": "10 months",
      "location": "Sylhet",
      "category": "Rabbit",
      "image": "https://i.ibb.co/m5k2VSCp/02370ef3-f596-4f5a-80e7-e48d64103b91.jpg",
      "description": "As soft as mist and always hiding under pillows."
    },
    {
      "id": "29",
      "name": "Paws",
      "age": "2 years",
      "location": "Dhaka",
      "category": "Cat",
      "image": "https://i.ibb.co/BKyjBHTc/Blanket-Nom-and-like-OMG-get-some-yourself-some.jpg",
      "description": "A silent prowler with eyes that see straight through you."
    },
    {
      "id": "30",
      "name": "Thunder",
      "age": "2.5 years",
      "location": "Khulna",
      "category": "Dog",
      "image": "https://i.postimg.cc/CMXRd5cB/Polly.jpg",
      "description": "Thunder barks like a storm but cuddles like a cloud."
    },
    {
      "id": "31",
      "name": "Twix",
      "age": "4 months",
      "location": "Barisal",
      "category": "Rabbit",
      "image": "https://i.ibb.co/YBSH994p/bce5eeab-2d7c-4138-a1a9-5978e2317ace.jpg",
      "description": "Bouncy and bright — Twix has more energy than sense."
    },
    {
      "id": "32",
      "name": "Zuzu",
      "age": "6 months",
      "location": "Rajshahi",
      "category": "Parrot",
      "image": "https://i.postimg.cc/QN2Q9hmt/77857e70-104f-4077-ad3f-4adf92ad9d5c.jpg",
      "description": "Zuzu is cheeky, noisy, and smarter than your average toddler."
    },
    {
      "id": "33",
      "name": "Finny",
      "age": "1 year",
      "location": "Gazipur",
      "category": "Fish",
      "image": "https://i.postimg.cc/4dzJW6Dj/Yahoo.jpg",
      "description": "Finny swims in figure eights and chills like a zen master."
    },
    {
      "id": "34",
      "name": "Ash",
      "age": "7 years",
      "location": "Mymensingh",
      "category": "Cat",
      "image": "https://i.ibb.co/PsDDPTwM/Adoptable-pets-from-North-State-rescue-organizations.jpg",
      "description": "Old and wise — Ash naps hard and judges silently."
    },
    {
      "id": "35",
      "name": "Storm",
      "age": "2 years",
      "location": "Comilla",
      "category": "Dog",
      "image": "https://i.postimg.cc/9FsnQ6Rt/28-Photos-of-Samoyeds-That-Left-a-Paw-Print-on-Our-Hearts.jpg",
      "description": "Storm’s tail never stops wagging — even in his sleep."
    },
    {
      "id": "36",
      "name": "Cinnamon",
      "age": "3.3 years",
      "location": "Chittagong",
      "category": "Rabbit",
      "image": "https://i.ibb.co/H3KnYm3/image.jpg",
      "description": "Cinnamon is sweet but sneaky — your cords aren’t safe."
    },
    {
      "id": "37",
      "name": "Bubblegum",
      "age": "8 months",
      "location": "Rangpur",
      "category": "Hamster",
      "image": "https://i.postimg.cc/prfJV6gk/image.jpg",
      "description": "Runs marathons at night and hoards snacks by day."
    },
    {
      "id": "38",
      "name": "Kiwi",
      "age": "1.1 years",
      "location": "Dhaka",
      "category": "Parrot",
      "image": "https://i.postimg.cc/DZdSS3wW/8f05427d-e6d6-4896-aea8-4d9178642b49.jpg",
      "description": "Kiwi loves music and dances to phone ringtones."
    },
    {
      "id": "39",
      "name": "Splash",
      "age": "5 months",
      "location": "Barisal",
      "category": "Fish",
      "image": "https://i.postimg.cc/4x9NKR8J/9a77c64e-9481-4ab2-bb81-093734b7458d.jpg",
      "description": "Splash is colorful, quick, and a master of hide and seek."
    },
    {
      "id": "40",
      "name": "Mango",
      "age": "2.2 years",
      "location": "Sylhet",
      "category": "Cat",
      "image": "https://i.ibb.co/90tb4jr/Mau-sleeping-in-the-sun.jpg",
      "description": "Mango’s a sleepy boy who loves sunlight and slow blinks."
    },
    {
      "id": "41",
      "name": "Rolo",
      "age": "3 years",
      "location": "Rajshahi",
      "category": "Dog",
      "image": "https://i.postimg.cc/NM03H1g1/Meet-Baby-The-Adorable-Corgi-Puppy-Who-s-About-To-Steal-Your-Heart.jpg",
      "description": "Rolo is a happy, floppy-eared pup who loves belly rubs and rain."
    }
  ];
  
  export default petData;
  