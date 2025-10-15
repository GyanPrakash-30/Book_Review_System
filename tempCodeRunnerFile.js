// MongoDB Playground
// Use Ctrl+Space inside a snippet or a string literal to trigger completions.

// The current database to use.
use("test");
const books = [
  {
    "_id": "68e23ec73c05fe8164120800",
    "title": "The Secret of Secrets",
    "coverPhoto": "https://m.media-amazon.com/images/I/51lLR-NSL7L._SR480,440_.jpg",
    "description": "The brilliant new Robert Langdon thriller from the internationally bestselling author of THE DA VINCI CODE",
    "author": "Dan Brown",
    "price": 885,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120801",
    "title": "12 Years: My Messed-up Love Story",
    "coverPhoto": "https://m.media-amazon.com/images/I/41+aIwopttL._SR480,440_.jpg",
    "description": "A compelling story of love, heartbreak, and redemption spanning over a decade",
    "author": "Anjali Kumar",
    "price": 270,
    "genre": "romance"
  },
  {
    "_id": "68e23ec73c05fe8164120802",
    "title": "Mother Mary Comes to Me",
    "coverPhoto": "https://m.media-amazon.com/images/I/31TQ7j-aFAL._SR480,440_.jpg",
    "description": "From the Booker Prize-Winning Author, a profound exploration of faith and humanity",
    "author": "Arundhati Roy",
    "price": 605,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120803",
    "title": "The Art of Spending Money",
    "coverPhoto": "https://m.media-amazon.com/images/I/41sIsyaa8TL._SR480,440_.jpg",
    "description": "Simple Choices for a Richer Life - A Powerful Book on How to Use Money Wisely",
    "author": "Morgan Housel",
    "price": 338,
    "genre": "business-economics"
  },
  {
    "_id": "68e23ec73c05fe8164120804",
    "title": "The Court of the Dead",
    "coverPhoto": "https://m.media-amazon.com/images/I/51FUs100wxL._SR480,440_.jpg",
    "description": "From the World of Percy Jackson: The Nico Di Angelo Adventures continues",
    "author": "Rick Riordan",
    "price": 479,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120805",
    "title": "The Productivity Mindset",
    "coverPhoto": "https://m.media-amazon.com/images/I/41MKiPrnW0L._SR480,440_.jpg",
    "description": "How to Improve Focus, Combat Laziness and Increase Productivity",
    "author": "Alex Carter",
    "price": 255,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe8164120806",
    "title": "The Loneliness of Sonia and Sunny",
    "coverPhoto": "https://m.media-amazon.com/images/I/51yeuRxu0CL._SR480,440_.jpg",
    "description": "Shortlisted for the Booker Prize 2025 - A Diaspora Fiction on Belonging and Modern Relationships",
    "author": "Priya Sharma",
    "price": 622,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120807",
    "title": "The Heartfulness Way, Book 2",
    "coverPhoto": "https://m.media-amazon.com/images/I/41pAumYKH7L._SR480,440_.jpg",
    "description": "Contemplating Life's Great Questions on the Nature of Reality",
    "author": "Daaji & Elizabeth Denley",
    "price": 385,
    "genre": "philosophy-religion"
  },
  {
    "_id": "68e23ec73c05fe8164120808",
    "title": "Gita for the Young and the Urban",
    "coverPhoto": "https://m.media-amazon.com/images/I/41jDbDj1qdL._SR480,440_.jpg",
    "description": "Unplug from the Noise, Tune into Your Soul",
    "author": "Swami Nityanand Charan Das",
    "price": 395,
    "genre": "philosophy-religion"
  },
  {
    "_id": "68e23ec73c05fe8164120809",
    "title": "Operation SINDOOR",
    "coverPhoto": "https://m.media-amazon.com/images/I/41eqi5p05tL._SR480,440_.jpg",
    "description": "The Untold Story of India's Deep Strikes Inside Pakistan",
    "author": "Former DG Defence Intelligence Agency",
    "price": 404,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe816412080a",
    "title": "Thief of Night",
    "coverPhoto": "https://m.media-amazon.com/images/I/51nhaQ1oBrL._SR480,440_.jpg",
    "description": "The stunning conclusion to the No. 1 Sunday Times bestselling dark fantasy Book of Night",
    "author": "Holly Black",
    "price": 571,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412080b",
    "title": "Diary of a Wimpy Kid: Partypooper",
    "coverPhoto": "https://m.media-amazon.com/images/I/51nPmtDIV5L._SR480,440_.jpg",
    "description": "Hilarious 20th Book in Jeff Kinney's #1 International Bestseller Series",
    "author": "Jeff Kinney",
    "price": 475,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe816412080c",
    "title": "The Defender",
    "coverPhoto": "https://m.media-amazon.com/images/I/41gUh0-LfjL.SR480,440.jpg",
    "description": "A gripping legal thriller about justice and redemption",
    "author": "John Grisham",
    "price": 599,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412080d",
    "title": "Finding My Way",
    "coverPhoto": "https://m.media-amazon.com/images/I/51vg0KdQNtL.SR480,440.jpg",
    "description": "A journey of self-discovery and personal transformation",
    "author": "Sarah Johnson",
    "price": 474,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe816412080e",
    "title": "Animals on the Train",
    "coverPhoto": "https://m.media-amazon.com/images/I/41BSuYZPJLL.SR480,440.jpg",
    "description": "A charming short story in the popular Puffin chapter book series",
    "author": "Ruskin Bond",
    "price": 157,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe816412080f",
    "title": "End Game",
    "coverPhoto": "https://m.media-amazon.com/images/I/41P2eDSPDvL.SR480,440.jpg",
    "description": "The ultimate race against time in this explosive new thriller",
    "author": "Jeffrey Archer",
    "price": 383,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120810",
    "title": "The Lion's Tale",
    "coverPhoto": "https://m.media-amazon.com/images/I/51aqK-oKebL.SR480,440.jpg",
    "description": "An epic adventure story set in the wild African savannah",
    "author": "Michael Morpurgo",
    "price": 325,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120811",
    "title": "The Gingerbread Bakery",
    "coverPhoto": "https://m.media-amazon.com/images/I/51f-6+fJRyL.SR480,440.jpg",
    "description": "Enemies to lovers cozy romance set in a charming bakery",
    "author": "Laurie Gilmore",
    "price": 339,
    "genre": "romance"
  },
  {
    "_id": "68e23ec73c05fe8164120812",
    "title": "CIRCLE OF DAYS",
    "coverPhoto": "https://m.media-amazon.com/images/I/41edwblrp+L.SR480,440.jpg",
    "description": "The epic new novel from the No. 1 bestselling author of The Pillars of the Earth",
    "author": "Ken Follett",
    "price": 799,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120813",
    "title": "Marble Hall Murders",
    "coverPhoto": "https://m.media-amazon.com/images/I/51Zy0IMXd5L.SR480,440.jpg",
    "description": "The BRAND NEW novel in the major hit BBC series Magpie Murders",
    "author": "Anthony Horowitz",
    "price": 413,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120814",
    "title": "Days at the Torunka Cafe",
    "coverPhoto": "https://m.media-amazon.com/images/I/51i2Al6AcyL.SR480,440.jpg",
    "description": "The brand new cosy novel from the bestselling author",
    "author": "Satoshi Yagisawa",
    "price": 269,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120815",
    "title": "The Chola Tigers",
    "coverPhoto": "https://m.media-amazon.com/images/I/514ai7fCVAL.SR480,440.jpg",
    "description": "Avengers of Somnath - A Historical Fiction by Amish",
    "author": "Amish Tripathi",
    "price": 300,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120816",
    "title": "Katabasis",
    "coverPhoto": "https://m.media-amazon.com/images/I/51wCAvffblL.SR480,440.jpg",
    "description": "New from the SUNDAY TIMES best-selling author of BABEL and YELLOWFACE",
    "author": "R.F. Kuang",
    "price": 445,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120817",
    "title": "The Ayodhya Alliance",
    "coverPhoto": "https://m.media-amazon.com/images/I/51gECulEXuL.SR480,440.jpg",
    "description": "Bharat Collection continues with this political thriller",
    "author": "Ashwin Sanghi",
    "price": 329,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120818",
    "title": "Six Days in Bombay",
    "coverPhoto": "https://m.media-amazon.com/images/I/51dKL56fCOL.SR480,440.jpg",
    "description": "A Novel exploring the vibrant city of Mumbai through six transformative days",
    "author": "Anita Desai",
    "price": 239,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120819",
    "title": "Bury Our Bones in the Midnight Soil",
    "coverPhoto": "https://m.media-amazon.com/images/I/51p2WgaDoCL.SR480,440.jpg",
    "description": "The Instant Number One Sunday Times Bestseller",
    "author": "Bernadine Evaristo",
    "price": 553,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412081a",
    "title": "The Women",
    "coverPhoto": "https://m.media-amazon.com/images/I/41T3UOC2H0L.SR480,440.jpg",
    "description": "The Instant Sunday Times Bestseller from the author of The Nightingale",
    "author": "Kristin Hannah",
    "price": 359,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412081b",
    "title": "With Love From The Morisaki Bookshop",
    "coverPhoto": "https://m.media-amazon.com/images/I/517ch37qBdL.SR480,440.jpg",
    "description": "A heartwarming story about books, love, and second chances",
    "author": "Satoshi Yagisawa",
    "price": 476,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412081c",
    "title": "Dream Count",
    "coverPhoto": "https://m.media-amazon.com/images/I/41aQXiEkY1L.SR480,440.jpg",
    "description": "A searing new novel by the bestselling and award-winning author of Americanah",
    "author": "Chimamanda Ngozi Adichie",
    "price": 359,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412081d",
    "title": "The Persians",
    "coverPhoto": "https://m.media-amazon.com/images/I/51PvVKzXzXL.SR480,440.jpg",
    "description": "The unmissable big family debut novel of 2025",
    "author": "Nadia Hashimi",
    "price": 295,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412081e",
    "title": "The Strawberry Stack Pancake House",
    "coverPhoto": "https://m.media-amazon.com/images/I/51m+ktcKr3L.SR480,440.jpg",
    "description": "Book 4 in the charming Dream Harbor series",
    "author": "Sheryl Woods",
    "price": 284,
    "genre": "romance"
  },
  {
    "_id": "68e23ec73c05fe816412081f",
    "title": "The Mysterious Bakery on Rue de Paris",
    "coverPhoto": "https://m.media-amazon.com/images/I/51mHgYjnWpL.SR480,440.jpg",
    "description": "A delightful mystery set in a Parisian bakery",
    "author": "Martin Walker",
    "price": 350,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120820",
    "title": "Heart Lamp",
    "coverPhoto": "https://m.media-amazon.com/images/I/41Iq87tscwL.SR480,440.jpg",
    "description": "Selected Stories by WINNER OF THE INTERNATIONAL BOOKER PRIZE 2025",
    "author": "Geetanjali Shree",
    "price": 259,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120821",
    "title": "Great Big Beautiful Life",
    "coverPhoto": "https://m.media-amazon.com/images/I/41fsnpTnLlL.SR480,440.jpg",
    "description": "A gripping tale of literary rivals and long-buried family secrets",
    "author": "Emily Henry",
    "price": 572,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120822",
    "title": "Not Quite Dead Yet",
    "coverPhoto": "https://m.media-amazon.com/images/I/51SHwI8IeiL.SR480,440.jpg",
    "description": "The Hardest Murder to Solve is Your Own",
    "author": "Holly Jackson",
    "price": 550,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120823",
    "title": "All the Way to the River",
    "coverPhoto": "https://m.media-amazon.com/images/I/51hMnPJIQZL.SR480,440.jpg",
    "description": "Love, Loss and Liberation in this powerful memoir",
    "author": "Tara Westover",
    "price": 454,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120824",
    "title": "Human Edge in the AI Age",
    "coverPhoto": "https://m.media-amazon.com/images/I/51VDX9uxpFL.SR480,440.jpg",
    "description": "Eight Timeless Mantras for Success in the digital era",
    "author": "Nandan Nilekani",
    "price": 499,
    "genre": "business-economics"
  },
  {
    "_id": "68e23ec73c05fe8164120825",
    "title": "One In a Billion",
    "coverPhoto": "https://m.media-amazon.com/images/I/414vtYkvBqL.SR480,440.jpg",
    "description": "Becoming India's First Master of Wine",
    "author": "Sonal Holland",
    "price": 390,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120826",
    "title": "I'm Not Lazy, I'm on Energy Saving Mode",
    "coverPhoto": "https://m.media-amazon.com/images/I/41rEOn+RdRL.SR480,440.jpg",
    "description": "A humorous take on modern life and productivity",
    "author": "Rohan Joshi",
    "price": 454,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe8164120827",
    "title": "Why the Poor Don't Kill Us",
    "coverPhoto": "https://m.media-amazon.com/images/I/41uDLZ3uKzL.SR480,440.jpg",
    "description": "The Psychology of Indians and social dynamics",
    "author": "Ashok Banker",
    "price": 445,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120828",
    "title": "Shattered Lands",
    "coverPhoto": "https://m.media-amazon.com/images/I/41IgLAbcvAL.SR480,440.jpg",
    "description": "Five Partitions and the Making of Modern Asia",
    "author": "Ramachandra Guha",
    "price": 467,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120829",
    "title": "The Seventh Jar",
    "coverPhoto": "https://m.media-amazon.com/images/I/41Sac7KHrnL.SR480,440.jpg",
    "description": "Your Path to Personal Mastery and Success",
    "author": "Deepak Chopra",
    "price": 259,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe816412082a",
    "title": "The World After Gaza",
    "coverPhoto": "https://m.media-amazon.com/images/I/41-DOfCumsL.SR480,440.jpg",
    "description": "Geopolitical analysis of the Middle East conflict",
    "author": "Thomas Friedman",
    "price": 492,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe816412082b",
    "title": "Our Living Constitution",
    "coverPhoto": "https://m.media-amazon.com/images/I/41795BU0zgL.SR480,440.jpg",
    "description": "A Concise Introduction & Commentary on constitutional law",
    "author": "Fali Nariman",
    "price": 322,
    "genre": "educational"
  },
  {
    "_id": "68e23ec73c05fe816412082c",
    "title": "Holy Tirthankars",
    "coverPhoto": "https://m.media-amazon.com/images/I/41TfdQwTYuL.SR480,440.jpg",
    "description": "Explore Jain Wisdom & Yogic Tools for spiritual growth",
    "author": "Daaji",
    "price": 931,
    "genre": "philosophy-religion"
  },
  {
    "_id": "68e23ec73c05fe816412082d",
    "title": "The Practice of Immortality",
    "coverPhoto": "https://m.media-amazon.com/images/I/41-CAhlL9HL.SR480,440.jpg",
    "description": "A Monk's Guide to Discovering Your Unlimited Potential",
    "author": "Gaur Gopal Das",
    "price": 366,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe816412082e",
    "title": "A Book of Books",
    "coverPhoto": "https://m.media-amazon.com/images/I/51nXpU1T2OL.SR480,440.jpg",
    "description": "Celebrating the love of reading and literature",
    "author": "Ruskin Bond",
    "price": 313.97,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe816412082f",
    "title": "Tibetan Suitcase",
    "coverPhoto": "https://m.media-amazon.com/images/I/51SQtpBUU3L.SR480,440.jpg",
    "description": "A journey through Tibetan culture and exile",
    "author": "Tsering Wangmo",
    "price": 325,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120830",
    "title": "The Tell",
    "coverPhoto": "https://m.media-amazon.com/images/I/415Ci8dZl6L.SR480,440.jpg",
    "description": "A psychological thriller about secrets and deception",
    "author": "Harlan Coben",
    "price": 699,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120831",
    "title": "Nalanda",
    "coverPhoto": "https://m.media-amazon.com/images/I/51dmthCPh1L.SR480,440.jpg",
    "description": "How It Changed the World through ancient wisdom",
    "author": "Amartya Sen",
    "price": 430,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120832",
    "title": "Legally Yours",
    "coverPhoto": "https://m.media-amazon.com/images/I/410xLoFTBBL.SR480,440.jpg",
    "description": "Every Woman's Guide to Her Legal Rights",
    "author": "Menaka Guruswamy",
    "price": 246,
    "genre": "educational"
  },
  {
    "_id": "68e23ec73c05fe8164120833",
    "title": "Affairs",
    "coverPhoto": "https://m.media-amazon.com/images/I/41JWPJY0b1L.SR480,440.jpg",
    "description": "Exploring complex relationships and human emotions",
    "author": "Elizabeth Gilbert",
    "price": 645,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120834",
    "title": "All Our Loves",
    "coverPhoto": "https://m.media-amazon.com/images/I/31F7gOJBewL.SR480,440.jpg",
    "description": "Journeys with Polyamory in Modern India",
    "author": "Devdutt Pattanaik",
    "price": 399,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe8164120835",
    "title": "How To Love Better",
    "coverPhoto": "https://m.media-amazon.com/images/I/412ClKkXE3L.SR480,440.jpg",
    "description": "The Path from Personal Growth to Deep Connection",
    "author": "Esther Perel",
    "price": 487,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe8164120836",
    "title": "Letters From Hindustan",
    "coverPhoto": "https://m.media-amazon.com/images/I/51AQLj+C-rL.SR480,440.jpg",
    "description": "Stories of Hope From Around The Country",
    "author": "William Dalrymple",
    "price": 266,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120837",
    "title": "Sucker Punch",
    "coverPhoto": "https://m.media-amazon.com/images/I/418eH-wczZL.SR480,440.jpg",
    "description": "Essays on modern culture and society",
    "author": "Chuck Klosterman",
    "price": 318,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120838",
    "title": "The Commonsense Diet",
    "coverPhoto": "https://m.media-amazon.com/images/I/41pWn5Ln7zL.SR480,440.jpg",
    "description": "Stop Overthinking Start Eating healthy",
    "author": "Rujuta Diwekar",
    "price": 207,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe8164120839",
    "title": "Unbarbaad",
    "coverPhoto": "https://m.media-amazon.com/images/I/41jUu6h8BvL.SR480,440.jpg",
    "description": "For Those Who Feel Lost in life's journey",
    "author": "Shobhit Nirwan",
    "price": 235,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe816412083a",
    "title": "The Constitution of India",
    "coverPhoto": "https://m.media-amazon.com/images/I/51gH7xwTEVL.SR480,440.jpg",
    "description": "An Illustrated Children's Book explaining democracy",
    "author": "Subhadra Sen Gupta",
    "price": 712,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe816412083b",
    "title": "India in Triangles",
    "coverPhoto": "https://m.media-amazon.com/images/I/51w-CjGOgIL.SR480,440.jpg",
    "description": "The Incredible Story of How India was Mapped",
    "author": "John Keay",
    "price": 216,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe816412083c",
    "title": "Shang-Chi And The Quest For Immortality",
    "coverPhoto": "https://m.media-amazon.com/images/I/51ASC9zlf0L.SR480,440.jpg",
    "description": "Original Marvel Graphic Novel adventure",
    "author": "Marvel Comics",
    "price": 436,
    "genre": "art-entertainment"
  },
  {
    "_id": "68e23ec73c05fe816412083d",
    "title": "Harry Potter",
    "coverPhoto": "https://m.media-amazon.com/images/I/51xqLYPlqLL.SR480,440.jpg",
    "description": "The magical world of wizards and witches",
    "author": "J.K. Rowling",
    "price": 324,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412083e",
    "title": "How to Be Happy with Who You Are",
    "coverPhoto": "https://m.media-amazon.com/images/I/51jGZFquoxL.SR480,440.jpg",
    "description": "Puffin Chapter Book with gorgeous illustrations",
    "author": "Sudha Murty",
    "price": 194,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe816412083f",
    "title": "Skandar and the Spirit War",
    "coverPhoto": "https://m.media-amazon.com/images/I/519Vtt0US-L.SR480,440.jpg",
    "description": "Unmissable finale to the adventure series",
    "author": "A.F. Steadman",
    "price": 571,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120840",
    "title": "Hermione Granger",
    "coverPhoto": "https://m.media-amazon.com/images/I/51EfX+udm3L.SR480,440.jpg",
    "description": "Exploring the brilliant witch from Harry Potter",
    "author": "J.K. Rowling",
    "price": 324,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120841",
    "title": "Ron Weasley",
    "coverPhoto": "https://m.media-amazon.com/images/I/51pA00gdy6L.SR480,440.jpg",
    "description": "The loyal friend's journey in the wizarding world",
    "author": "J.K. Rowling",
    "price": 324,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120842",
    "title": "Dragon Masters #29",
    "coverPhoto": "https://m.media-amazon.com/images/I/51YabgljImL.SR480,440.jpg",
    "description": "Magic Of The Wizard Dragon continues the series",
    "author": "Tracey West",
    "price": 188,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120843",
    "title": "Beyond the Syllabus",
    "coverPhoto": "https://m.media-amazon.com/images/I/51loq3SPCVL.SR480,440.jpg",
    "description": "The Real-Life Guide for Teenagers Who Want More than Just Marks",
    "author": "Sandeep Maheshwari",
    "price": 219,
    "genre": "health-lifestyle"
  },
  {
    "_id": "68e23ec73c05fe8164120844",
    "title": "Agatha Oddly Collection",
    "coverPhoto": "https://m.media-amazon.com/images/I/51V5Kue0nFL.SR480,440.jpg",
    "description": "3 Books Collection of mystery adventures",
    "author": "Lena Jones",
    "price": 599,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120845",
    "title": "Geronimo Stilton Four-Cheese Box Set",
    "coverPhoto": "https://m.media-amazon.com/images/I/41QFogeEV2L.SR480,440.jpg",
    "description": "Books 1-4 of the popular children's series",
    "author": "Geronimo Stilton",
    "price": 909,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120846",
    "title": "The Secret Life Of Captain Scowl",
    "coverPhoto": "https://m.media-amazon.com/images/I/51EAI9G-uBL.SR480,440.jpg",
    "description": "A pirate adventure for young readers",
    "author": "Michael Morpurgo",
    "price": 188,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120847",
    "title": "Life of Bhagat Singh",
    "coverPhoto": "https://m.media-amazon.com/images/I/51ynEnIWTKL.SR480,440.jpg",
    "description": "Classic Indian Stories of the freedom fighter",
    "author": "Vikram Sampath",
    "price": 161,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120848",
    "title": "5 Minute Vedic Stories for Kids",
    "coverPhoto": "https://m.media-amazon.com/images/I/51EOIMdYq5L.SR480,440.jpg",
    "description": "Ancient wisdom in short stories for children",
    "author": "Devdutt Pattanaik",
    "price": 209,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120849",
    "title": "1 2 3 Idlis in a Sambar Sea",
    "coverPhoto": "https://m.media-amazon.com/images/I/41he8BiV+XL.SR480,440.jpg",
    "description": "A fun counting book with Indian food theme",
    "author": "Lakshmi Iyer",
    "price": 339,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe816412084a",
    "title": "Legendary Heroes",
    "coverPhoto": "https://m.media-amazon.com/images/I/51vTC5aVAGL.SR480,440.jpg",
    "description": "Epic Characters from Across the Ages",
    "author": "Stephen Fry",
    "price": 1094,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe816412084b",
    "title": "Krishna Deva Raya",
    "coverPhoto": "https://m.media-amazon.com/images/I/51XFO06Rb6L.SR480,440.jpg",
    "description": "King of Kings from Vijayanagara empire",
    "author": "Abraham Eraly",
    "price": 324,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe816412084c",
    "title": "Empires of India: The Mauryas",
    "coverPhoto": "https://m.media-amazon.com/images/I/51dA4KykHQL.SR480,440.jpg",
    "description": "Exploring ancient Indian empire history",
    "author": "Romila Thapar",
    "price": 184,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe816412084d",
    "title": "Timeless Tales from the Vedas and Upanishad",
    "coverPhoto": "https://m.media-amazon.com/images/I/51UytB7wMOL.SR480,440.jpg",
    "description": "Ancient wisdom for modern readers",
    "author": "Eknath Easwaran",
    "price": 166,
    "genre": "philosophy-religion"
  },
  {
    "_id": "68e23ec73c05fe816412084e",
    "title": "The Whispering Mountains",
    "coverPhoto": "https://m.media-amazon.com/images/I/51hOl3-GA5L.SR480,440.jpg",
    "description": "Greatest Himalayan Folktales collection",
    "author": "Ruskin Bond",
    "price": 468,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412084f",
    "title": "Folktales from Kashmir",
    "coverPhoto": "https://m.media-amazon.com/images/I/51x+ISzlUBL.SR480,440.jpg",
    "description": "Traditional stories from the valley",
    "author": "Salman Rushdie",
    "price": 263,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120850",
    "title": "Ghosts, Supernatural and Tales of the Uncanny",
    "coverPhoto": "https://m.media-amazon.com/images/I/41ZMv4LvG9L.SR480,440.jpg",
    "description": "Satyajit Ray's iconic horror stories",
    "author": "Satyajit Ray",
    "price": 238,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120851",
    "title": "Agalya in the Spotlight",
    "coverPhoto": "https://m.media-amazon.com/images/I/4179xwVy8FL.SR480,440.jpg",
    "description": "A Fresh, Modern Twist to Rapunzel",
    "author": "Anushka Ravishankar",
    "price": 170,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120852",
    "title": "Ruskin Bond: Life's Magic Moments",
    "coverPhoto": "https://m.media-amazon.com/images/I/51jeSwNRF0L.SR480,440.jpg",
    "description": "Life Lessons and Reflections from 90 Years",
    "author": "Ruskin Bond",
    "price": 218,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120853",
    "title": "House of Flame and Shadow",
    "coverPhoto": "https://m.media-amazon.com/images/I/51BAbN5rK8L.SR480,440.jpg",
    "description": "The INTERNATIONAL BESTSELLER Crescent City series",
    "author": "Sarah J. Maas",
    "price": 427,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120854",
    "title": "Watch Me",
    "coverPhoto": "https://m.media-amazon.com/images/I/41yr4m3VRGL.SR480,440.jpg",
    "description": "Dystopian romance set in social media world",
    "author": "Tahereh Mafi",
    "price": 281,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120855",
    "title": "Fearful",
    "coverPhoto": "https://m.media-amazon.com/images/I/51iEIXmOJ-L.SR480,440.jpg",
    "description": "Companion to epic romantasy trilogy",
    "author": "Rebecca Yarros",
    "price": 329,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120856",
    "title": "Love Arranged",
    "coverPhoto": "https://m.media-amazon.com/images/I/41-bXSyFupL.SR480,440.jpg",
    "description": "Modern take on arranged marriages",
    "author": "Sundari Venkatraman",
    "price": 437,
    "genre": "romance"
  },
  {
    "_id": "68e23ec73c05fe8164120857",
    "title": "Pitcher Perfect",
    "coverPhoto": "https://m.media-amazon.com/images/I/51Q+HDVVIWL.SR480,440.jpg",
    "description": "Sports romance with baseball theme",
    "author": "Sarina Bowen",
    "price": 341,
    "genre": "romance"
  },
  {
    "_id": "68e23ec73c05fe8164120858",
    "title": "Lessons in Power",
    "coverPhoto": "https://m.media-amazon.com/images/I/51If4oQ2kLL.SR480,440.jpg",
    "description": "Political intrigue and power dynamics",
    "author": "Robert Greene",
    "price": 894,
    "genre": "non-fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120859",
    "title": "The Ruling Class",
    "coverPhoto": "https://m.media-amazon.com/images/I/515z6jTdY1L.SR480,440.jpg",
    "description": "Examination of elite power structures",
    "author": "Jeffrey Archer",
    "price": 898,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412085a",
    "title": "Glorious Rivals",
    "coverPhoto": "https://m.media-amazon.com/images/I/51NWmE95lOL.SR480,440.jpg",
    "description": "Explosive series in the world of The Inheritance Games",
    "author": "Jennifer Lynn Barnes",
    "price": 559,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe816412085b",
    "title": "Amelia, If Only",
    "coverPhoto": "https://m.media-amazon.com/images/I/41Ak01ctNFL.SR480,440.jpg",
    "description": "A story of second chances and redemption",
    "author": "Jodi Picoult",
    "price": 292.39,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412085c",
    "title": "A Cruel Thirst",
    "coverPhoto": "https://m.media-amazon.com/images/I/51OPucsgs8L.SR480,440.jpg",
    "description": "Buffy meets Zorro in this hot new YA romantasy",
    "author": "Roshani Chokshi",
    "price": 322,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe816412085d",
    "title": "Stars Will Guide You Home",
    "coverPhoto": "https://m.media-amazon.com/images/I/41dQkcbuFDL.SR480,440.jpg",
    "description": "Emotional Story of Loneliness, Love, and Self-Discovery",
    "author": "Stuti Changle",
    "price": 133.5,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412085e",
    "title": "The Rose Bargain",
    "coverPhoto": "https://m.media-amazon.com/images/I/51jc5XRArmL.SR480,440.jpg",
    "description": "Historical romance set in Victorian England",
    "author": "Lisa Kleypas",
    "price": 307,
    "genre": "romance"
  },
  {
    "_id": "68e23ec73c05fe816412085f",
    "title": "Problematic Summer Romance",
    "coverPhoto": "https://m.media-amazon.com/images/I/51fvEziesiL.SR480,440.jpg",
    "description": "From the bestselling author of Deep End",
    "author": "Ali Hazelwood",
    "price": 375,
    "genre": "romance"
  },
  {
    "_id": "68e23ec73c05fe8164120860",
    "title": "The Tenant",
    "coverPhoto": "https://m.media-amazon.com/images/I/41indO4macL.SR480,440.jpg",
    "description": "Twisty Thriller from Bestselling Author",
    "author": "Freida McFadden",
    "price": 351.45,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120861",
    "title": "King of Envy",
    "coverPhoto": "https://m.media-amazon.com/images/I/41VoIGN-qbL.SR480,440.jpg",
    "description": "Kings of Sin series continues",
    "author": "Ana Huang",
    "price": 308,
    "genre": "romance"
  },
  {
    "_id": "68e23ec73c05fe8164120862",
    "title": "Fearless",
    "coverPhoto": "https://m.media-amazon.com/images/I/51nTuseHqxL.SR480,440.jpg",
    "description": "Epic conclusion to the Powerless Trilogy",
    "author": "Lauren Roberts",
    "price": 359,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120863",
    "title": "Falling Fast",
    "coverPhoto": "https://m.media-amazon.com/images/I/41yTlKqii0L.SR480,440.jpg",
    "description": "Contemporary romance about unexpected love",
    "author": "Colleen Hoover",
    "price": 375,
    "genre": "romance"
  },
  {
    "_id": "68e23ec73c05fe8164120864",
    "title": "The Hunger Games #05: Sunrise on the Reaping",
    "coverPhoto": "https://m.media-amazon.com/images/I/419JCm3Tr+L.SR480,440.jpg",
    "description": "A Hunger Games Novel continuing the saga",
    "author": "Suzanne Collins",
    "price": 660,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120865",
    "title": "After Life",
    "coverPhoto": "https://m.media-amazon.com/images/I/415OGkK11FL.SR480,440.jpg",
    "description": "Tear-jerker masterpiece from bestselling author",
    "author": "Gayle Forman",
    "price": 281,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120866",
    "title": "Our Infinite Fates",
    "coverPhoto": "https://m.media-amazon.com/images/I/51C-NxyjLEL.SR480,440.jpg",
    "description": "Exploring destiny and life choices",
    "author": "Adam Silvera",
    "price": 439,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120867",
    "title": "My Fairy God Somebody",
    "coverPhoto": "https://m.media-amazon.com/images/I/51aj9QoR2CL.SR480,440.jpg",
    "description": "Magical realism with contemporary twist",
    "author": "Sophie Kinsella",
    "price": 775,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe8164120868",
    "title": "This Song is (Not) For You",
    "coverPhoto": "https://m.media-amazon.com/images/I/51sFWmNsoqL.SR480,440.jpg",
    "description": "From the author of the sensational duology",
    "author": "Laura Nowlin",
    "price": 322,
    "genre": "children-ya"
  },
  {
    "_id": "68e23ec73c05fe8164120869",
    "title": "The Beasts We Bury",
    "coverPhoto": "https://m.media-amazon.com/images/I/51qJlnkc68L.SR480,440.jpg",
    "description": "Darkly addictive slow-burn enemies-to-lovers romantasy",
    "author": "Raven Kennedy",
    "price": 471,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412086a",
    "title": "House of War and Bone",
    "coverPhoto": "https://m.media-amazon.com/images/I/51EZWCS-sTL.SR480,440.jpg",
    "description": "Gilded City series continues with epic fantasy",
    "author": "Hannah Whitten",
    "price": 332.25,
    "genre": "fiction"
  },
  {
    "_id": "68e23ec73c05fe816412086b",
    "title": "The Troublemakers",
    "coverPhoto": "https://m.media-amazon.com/images/I/51G2aMBGCKL.SR480,440.jpg",
    "description": "A story of rebellion and friendship",
    "author": "Katherine Applegate",
    "price": 438,
    "genre": "children-ya"
  }
]
// Find a document in a collection.
db.getCollection("books").insertMany(books);