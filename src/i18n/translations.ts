import { Language } from '../types';

export interface Translations {
  appName: string;
  tagline: string;
  chooseLanguage: string;
  selectLanguageTitle: string;
  selectLanguageSubtitle: string;
  continueBtn: string;
  
  // Auth
  loginTitle: string;
  enterPhone: string;
  phonePlaceholder: string;
  sendOtp: string;
  otpSentTo: string;
  enterOtp: string;
  verifyOtp: string;
  resendOtp: string;
  mockOtpHint: string;
  selectAccountType: string;
  sellerRoleTitle: string;
  sellerRoleDesc: string;
  buyerRoleTitle: string;
  buyerRoleDesc: string;
  
  // Buyer types
  selectBuyerType: string;
  groceryBuyerTitle: string;
  groceryBuyerDesc: string;
  bulkBuyerTitle: string;
  bulkBuyerDesc: string;

  // Nav
  home: string;
  orders: string;
  products: string;
  earnings: string;
  profile: string;
  cart: string;
  requirements: string;
  responses: string;
  deals: string;

  // Seller Dashboard
  welcomeFarmer: string;
  onlineStatus: string;
  offlineStatus: string;
  toggleOnline: string;
  todayEarnings: string;
  ordersCompleted: string;
  newOrderAlert: string;
  accept: string;
  reject: string;
  startDelivery: string;
  reachedBuyer: string;
  confirmDelivery: string;
  enterDeliveryOtp: string;
  bulkRequestsTitle: string;
  availableProducts: string;
  addProduct: string;
  editProduct: string;
  stock: string;
  price: string;
  perKg: string;

  // Grocery Buyer
  searchProduce: string;
  categories: string;
  allCategories: string;
  grains: string;
  vegetables: string;
  fruits: string;
  spices: string;
  dairy: string;
  addToCart: string;
  viewCart: string;
  checkout: string;
  deliveryLocation: string;
  useCurrentLocation: string;
  estDeliveryTime: string;
  placeOrder: string;
  orderTotal: string;
  findingSellers: string;
  sellersNotified: string;
  sellerFound: string;
  waitingSellerConfirm: string;
  orderAccepted: string;
  sellerOnTheWay: string;
  sellerArrived: string;
  orderDelivered: string;
  trackOrder: string;
  contactSeller: string;
  contactBuyer: string;
  shareDeliveryOtpWithFarmer: string;

  // Bulk Buyer
  createBulkReq: string;
  productName: string;
  quantityKg: string;
  expectedPrice: string;
  requiredDate: string;
  additionalNotes: string;
  sendRequirement: string;
  bulkBroadcastSent: string;
  interestedFarmers: string;
  acceptDeal: string;
  dealAccepted: string;
  phoneRevealedNote: string;
  phoneHiddenNote: string;
  buyerPhone: string;
  sellerPhone: string;
  canYouSupply: string;
  yesICanSupply: string;
  noCannotSupply: string;
  offeredPrice: string;
  supplyQty: string;
  submitOffer: string;

  // Map & Distance
  distanceAway: string;
  estArrival: string;
  minutes: string;
  km: string;

  // Common
  changeLanguage: string;
  switchUser: string;
  demoMode: string;
  resetDemo: string;
  rating: string;
  status: string;
  success: string;
  cancel: string;
  save: string;
  call: string;
  privacyBadge: string;
  directFromFarm: string;
  
  // Global Search
  searchPlaceholderGlobal: string;
  searchResults: string;
  searchAll: string;
  searchProducts: string;
  searchFarms: string;
  searchDeals: string;
  noResultsFound: string;
  trendingSearches: string;
  quickAdd: string;
  viewDeal: string;
  viewFarm: string;
}

export const translations: Record<Language, Translations> = {
  en: {
    appName: "FarmerConnect",
    tagline: "From Farmer to Buyer — Simple, Direct, Transparent",
    chooseLanguage: "Choose Your Language",
    selectLanguageTitle: "Select Language / உங்கள் மொழி / अपनी भाषा",
    selectLanguageSubtitle: "Choose your preferred language to continue",
    continueBtn: "Continue",

    loginTitle: "Login with Mobile Number",
    enterPhone: "Enter 10-digit Mobile Number",
    phonePlaceholder: "98765 43210",
    sendOtp: "GET OTP",
    otpSentTo: "OTP sent to +91",
    enterOtp: "Enter 4-digit OTP",
    verifyOtp: "VERIFY & LOGIN",
    resendOtp: "Resend OTP",
    mockOtpHint: "Demo OTP is: 1234 (auto-filled for quick testing)",
    selectAccountType: "Select Account Type",
    sellerRoleTitle: "SELLER / FARMER",
    sellerRoleDesc: "Sell your farm harvest directly to buyers at fair prices",
    buyerRoleTitle: "BUYER",
    buyerRoleDesc: "Buy fresh harvest for home or bulk business needs",

    selectBuyerType: "What type of buyer are you?",
    groceryBuyerTitle: "🛒 Grocery Buyer",
    groceryBuyerDesc: "For daily household fresh produce & groceries",
    bulkBuyerTitle: "📦 Bulk Buyer",
    bulkBuyerDesc: "For hotels, restaurants, shops, wholesalers (large KG)",

    home: "Home",
    orders: "Orders",
    products: "Products",
    earnings: "Earnings",
    profile: "Profile",
    cart: "Cart",
    requirements: "Requirements",
    responses: "Responses",
    deals: "Deals",

    welcomeFarmer: "Welcome, Farmer",
    onlineStatus: "Online (Ready for Orders)",
    offlineStatus: "Offline (Not receiving orders)",
    toggleOnline: "Go Online / Offline",
    todayEarnings: "Today's Earnings",
    ordersCompleted: "Orders Completed",
    newOrderAlert: "🔔 NEW ORDER REQUEST NEARBY",
    accept: "YES – Accept",
    reject: "NO – Reject",
    startDelivery: "🚚 Start Delivery",
    reachedBuyer: "📍 Reached Buyer Location",
    confirmDelivery: "✅ Confirm Delivery",
    enterDeliveryOtp: "Enter 4-Digit Buyer OTP",
    bulkRequestsTitle: "📦 Bulk Buyer Requests Near You",
    availableProducts: "My Harvest / Products",
    addProduct: "+ Add New Produce",
    editProduct: "Edit Produce",
    stock: "Available Stock",
    price: "Price",
    perKg: "per kg",

    searchProduce: "Search fresh produce (e.g. Paddy, Tomato, Onion)...",
    categories: "Categories",
    allCategories: "All Produce",
    grains: "Grains & Cereals",
    vegetables: "Vegetables",
    fruits: "Fruits",
    spices: "Spices",
    dairy: "Dairy & Milk",
    addToCart: "Add to Cart",
    viewCart: "View Cart",
    checkout: "Proceed to Order",
    deliveryLocation: "Delivery Location",
    useCurrentLocation: "Use My GPS Location",
    estDeliveryTime: "Estimated Delivery Time",
    placeOrder: "PLACE ORDER",
    orderTotal: "Total Amount",
    findingSellers: "🔍 Finding nearby farmers...",
    sellersNotified: "🔔 Nearby farmers have been notified!",
    sellerFound: "✅ Farmer Found!",
    waitingSellerConfirm: "Waiting for farmer confirmation...",
    orderAccepted: "🟢 Order Accepted by Farmer",
    sellerOnTheWay: "🚜 Farmer is travelling to your location",
    sellerArrived: "📍 Farmer has arrived outside",
    orderDelivered: "🎉 Order Delivered Successfully!",
    trackOrder: "Track Live Order",
    contactSeller: "Contact Farmer",
    contactBuyer: "Contact Buyer",
    shareDeliveryOtpWithFarmer: "Share this Delivery PIN with farmer on arrival",

    createBulkReq: "Create Bulk Requirement",
    productName: "Product / Crop Name",
    quantityKg: "Quantity in KG / Quintals",
    expectedPrice: "Expected Price (₹/KG) - Optional",
    requiredDate: "Required Date",
    additionalNotes: "Quality / Packing Requirements",
    sendRequirement: "SEND REQUIREMENT TO FARMERS",
    bulkBroadcastSent: "✅ Broadcasted to all nearby farmers!",
    interestedFarmers: "Interested Farmers Ready to Supply",
    acceptDeal: "🤝 ACCEPT DEAL",
    dealAccepted: "✅ Deal Accepted! Direct contact enabled.",
    phoneRevealedNote: "Direct Phone Number is now revealed to both parties for smooth delivery.",
    phoneHiddenNote: "Phone number hidden for privacy until deal is accepted.",
    buyerPhone: "Buyer Phone",
    sellerPhone: "Farmer Phone",
    canYouSupply: "Can you supply this bulk requirement?",
    yesICanSupply: "YES – I Can Supply",
    noCannotSupply: "NO – Pass",
    offeredPrice: "Your Offered Price (₹/kg)",
    supplyQty: "Quantity You Can Supply (KG)",
    submitOffer: "Submit Supply Offer",

    distanceAway: "away",
    estArrival: "Estimated arrival",
    minutes: "minutes",
    km: "km",

    changeLanguage: "Change Language",
    switchUser: "Quick Switch Actor",
    demoMode: "SIH Demo Mode",
    resetDemo: "Reset Demo Data",
    rating: "Rating",
    status: "Status",
    success: "Success",
    cancel: "Cancel",
    save: "Save",
    call: "Call",
    privacyBadge: "🔒 Privacy Protected",
    directFromFarm: "Direct Farm Fresh",

    // Global Search
    searchPlaceholderGlobal: "Search products, farms, active deals...",
    searchResults: "Search Results",
    searchAll: "All",
    searchProducts: "Products",
    searchFarms: "Farms & Farmers",
    searchDeals: "Active Deals",
    noResultsFound: "No matching items found",
    trendingSearches: "Popular Searches",
    quickAdd: "Add to Cart",
    viewDeal: "View Deal",
    viewFarm: "View Farm"
  },
  ta: {
    appName: "ஃபார்மர்கனெக்ட்",
    tagline: "விவசாயியிடமிருந்து வாங்குபவருக்கு — எளிய, நேரடி, வெளிப்படையான சந்தை",
    chooseLanguage: "உங்கள் மொழியை தேர்வு செய்யவும்",
    selectLanguageTitle: "மொழியை தேர்வு செய்யவும்",
    selectLanguageSubtitle: "தொடர உங்கள் விருப்பமான மொழியை தேர்ந்தெடுக்கவும்",
    continueBtn: "தொடரவும்",

    loginTitle: "கைபேசி எண் மூலம் உள்நுழைக",
    enterPhone: "10 இலக்க மொபைல் எண் உள்ளிடவும்",
    phonePlaceholder: "98765 43210",
    sendOtp: "OTP பெறுக",
    otpSentTo: "OTP அனுப்பப்பட்டது: +91",
    enterOtp: "4 இலக்க OTP உள்ளிடவும்",
    verifyOtp: "சரிபார்த்து உள்நுழைக",
    resendOtp: "மீண்டும் OTP அனுப்புக",
    mockOtpHint: "மாதிரி OTP: 1234 (தானாக நிரப்பப்பட்டது)",
    selectAccountType: "கணக்கு வகையை தேர்ந்தெடுக்கவும்",
    sellerRoleTitle: "விவசாயி / விற்பனையாளர்",
    sellerRoleDesc: "விளைபொருட்களை இடைத்தரகர் இன்றி நேரடியாக நியாய விலைக்கு விற்க",
    buyerRoleTitle: "வாங்குபவர்",
    buyerRoleDesc: "வீட்டுக்கு அல்லது மொத்த வணிகத்திற்கு நேரடி விளைபொருட்கள் வாங்க",

    selectBuyerType: "நீங்கள் என்ன வகை வாங்குபவர்?",
    groceryBuyerTitle: "🛒 சில்லறை / வீட்டு வாங்குபவர்",
    groceryBuyerDesc: "தினசரி வீட்டு பயன்பாட்டுக்கான காய்கறி, அரிசி, தானியங்கள்",
    bulkBuyerTitle: "📦 மொத்த கொள்முதல் வாங்குபவர்",
    bulkBuyerDesc: "ஹோட்டல், உணவகம், மளிகை கடைகள், மொத்த வியாபாரிகள் (அதிக அளவு)",

    home: "முகப்பு",
    orders: "ஆர்டர்கள்",
    products: "விளைபொருட்கள்",
    earnings: "வருமானம்",
    profile: "சுயவிவரம்",
    cart: "கூடை",
    requirements: "தேவைகள்",
    responses: "பதில்கள்",
    deals: "ஒப்பந்தங்கள்",

    welcomeFarmer: "வணக்கம், விவசாயி தோழரே",
    onlineStatus: "ஆன்லைன் (ஆர்டர் பெற தயார்)",
    offlineStatus: "ஆஃப்லைன் (ஆர்டர் பெறவில்லை)",
    toggleOnline: "ஆன்லைன் / ஆஃப்லைன் மாற்றுக",
    todayEarnings: "இன்றைய வருமானம்",
    ordersCompleted: "முடித்த ஆர்டர்கள்",
    newOrderAlert: "🔔 புதிய ஆர்டர் வந்துள்ளது!",
    accept: "ஆம் – ஏற்றுக்கொள்",
    reject: "இல்லை – வேண்டாம்",
    startDelivery: "🚚 டெலிவரி தொடங்கவும்",
    reachedBuyer: "📍 வாங்குபவர் இடத்தை அடைந்தேன்",
    confirmDelivery: "✅ டெலிவரி முடிந்தது",
    enterDeliveryOtp: "வாங்குபவரின் 4-இலக்க OTP உள்ளிடவும்",
    bulkRequestsTitle: "📦 அருகிலுள்ள மொத்த கொள்முதல் தேவைகள்",
    availableProducts: "என் விளைபொருட்கள்",
    addProduct: "+ புதிய பொருள் சேர்க்க",
    editProduct: "பொருளை திருத்து",
    stock: "இருப்பு அளவு",
    price: "விலை",
    perKg: "ஒரு கிலோவிற்கு",

    searchProduce: "பொருளைத் தேடுங்கள் (எ.கா: நெல், தக்காளி, வெங்காயம்)...",
    categories: "பிரிவுகள்",
    allCategories: "அனைத்து பொருட்கள்",
    grains: "தானியங்கள் & நெல்",
    vegetables: "காய்கறிகள்",
    fruits: "பழங்கள்",
    spices: "மசாலா & மூலிகைகள்",
    dairy: "பால் & பண்ணை",
    addToCart: "கூடையில் சேர்",
    viewCart: "கூடையைப் பார்",
    checkout: "ஆர்டர் செய்ய தொடர்க",
    deliveryLocation: "டெலிவரி செய்யும் இடம்",
    useCurrentLocation: "தற்போதைய GPS இடத்தை பயன்படுத்து",
    estDeliveryTime: "எதிர்பார்க்கப்படும் டெலிவரி நேரம்",
    placeOrder: "ஆர்டர் செய்",
    orderTotal: "மொத்த தொகை",
    findingSellers: "🔍 அருகிலுள்ள விவசாயிகளைத் தேடுகிறது...",
    sellersNotified: "🔔 அருகிலுள்ள விவசாயிகளுக்கு தகவல் அனுப்பப்பட்டது!",
    sellerFound: "✅ விவசாயி ஆர்டரை ஏற்றுக் கொண்டார்!",
    waitingSellerConfirm: "விவசாயி உறுதிப்படுத்த காத்திருக்கிறது...",
    orderAccepted: "🟢 விவசாயி ஏற்றுக்கொண்டார்",
    sellerOnTheWay: "🚜 விவசாயி உங்கள் இடத்தை நோக்கி வருகிறார்",
    sellerArrived: "📍 விவசாயி வந்துவிட்டார்",
    orderDelivered: "🎉 பொருட்கள் வெற்றிகரமாக டெலிவரி செய்யப்பட்டது!",
    trackOrder: "நேரடி இருப்பிடத்தைக் காண்க",
    contactSeller: "விவசாயியைத் தொடர்பு கொள்ள",
    contactBuyer: "வாங்குபவரைத் தொடர்பு கொள்ள",
    shareDeliveryOtpWithFarmer: "விவசாயியிடம் கொடுக்க வேண்டிய OTP குறியீடு",

    createBulkReq: "மொத்த கொள்முதல் தேவை உருவாக்குக",
    productName: "பயிர் / விளைபொருள் பெயர்",
    quantityKg: "தேவையான அளவு (கிலோவில்)",
    expectedPrice: "எதிர்பார்க்கும் விலை (₹/கிலோ) - விருப்பம்",
    requiredDate: "தேவையான நாள்",
    additionalNotes: "தரம் / பேக்கிங் விவரங்கள்",
    sendRequirement: "விவசாயிகளுக்கு தேவையை அனுப்புக",
    bulkBroadcastSent: "✅ அருகிலுள்ள அனைத்து விவசாயிகளுக்கும் அனுப்பப்பட்டது!",
    interestedFarmers: "வழங்க தயாராக உள்ள விவசாயிகள்",
    acceptDeal: "🤝 ஒப்பந்தத்தை ஏற்றுக்கொள்",
    dealAccepted: "✅ ஒப்பந்தம் முடிந்தது! தொலைபேசி எண் பகிரப்பட்டது.",
    phoneRevealedNote: "நேரடி பேச்சுவார்த்தைக்காக தொலைபேசி எண் இப்போது இருவருக்கும் காட்டப்படுகிறது.",
    phoneHiddenNote: "தனியுரிமைக்காக ஒப்பந்தம் முடியும் வரை தொலைபேசி எண் மறைக்கப்பட்டுள்ளது.",
    buyerPhone: "வாங்குபவர் எண்",
    sellerPhone: "விவசாயி எண்",
    canYouSupply: "இந்த மொத்த தேவையை உங்களால் வழங்க முடியுமா?",
    yesICanSupply: "ஆம் – என்னால் வழங்க முடியும்",
    noCannotSupply: "இல்லை – வேண்டாம்",
    offeredPrice: "உங்கள் விலை (₹/கிலோ)",
    supplyQty: "உங்களால் வழங்கக்கூடிய அளவு (கிலோ)",
    submitOffer: "வழங்கும் திட்டத்தை சமர்ப்பி",

    distanceAway: "தொலைவில்",
    estArrival: "எதிர்பார்க்கும் நேரம்",
    minutes: "நிமிடங்கள்",
    km: "கி.மீ",

    changeLanguage: "மொழி மாற்றம்",
    switchUser: "பயனர் மாற்றம்",
    demoMode: "மாதிரி டெமோ",
    resetDemo: "தரவை மீட்டமை",
    rating: "மதிப்பீடு",
    status: "நிலை",
    success: "வெற்றி",
    cancel: "ரத்து செய்",
    save: "சேமி",
    call: "அழைக்க",
    privacyBadge: "🔒 பாதுகாப்பான தனியுரிமை",
    directFromFarm: "தோட்டத்து நேரடி பசுமை",

    // Global Search
    searchPlaceholderGlobal: "பொருட்கள், பண்ணைகள், டீல்கள் தேடுக...",
    searchResults: "தேடல் முடிவுகள்",
    searchAll: "அனைத்தும்",
    searchProducts: "விளைபொருட்கள்",
    searchFarms: "பண்ணைகள் & விவசாயிகள்",
    searchDeals: "மொத்த டீல்கள்",
    noResultsFound: "பொருந்தும் முடிவுகள் எதுவும் இல்லை",
    trendingSearches: "பிரபலமான தேடல்கள்",
    quickAdd: "கூடையில் சேர்",
    viewDeal: "டீலைப் பார்",
    viewFarm: "பண்ணையைப் பார்"
  },
  hi: {
    appName: "फार्मरकनेक्ट",
    tagline: "किसान से सीधे खरीदार तक — सरल, प्रत्यक्ष, पारदर्शी",
    chooseLanguage: "अपनी भाषा चुनें",
    selectLanguageTitle: "अपनी भाषा चुनें",
    selectLanguageSubtitle: "आगे बढ़ने के लिए अपनी पसंदीदा भाषा चुनें",
    continueBtn: "आगे बढ़ें",

    loginTitle: "मोबाइल नंबर से लॉगिन करें",
    enterPhone: "10 अंकों का मोबाइल नंबर दर्ज करें",
    phonePlaceholder: "98765 43210",
    sendOtp: "OTP प्राप्त करें",
    otpSentTo: "OTP भेजा गया: +91",
    enterOtp: "4 अंकों का OTP दर्ज करें",
    verifyOtp: "सत्यापित करें और लॉगिन करें",
    resendOtp: "OTP पुनः भेजें",
    mockOtpHint: "डेमो OTP: 1234 (स्वतः भरा गया)",
    selectAccountType: "खाता प्रकार चुनें",
    sellerRoleTitle: "विक्रेता / किसान",
    sellerRoleDesc: "अपनी उपज बिना बिचौलिए के सही दाम पर सीधे बेचें",
    buyerRoleTitle: "खरीदार",
    buyerRoleDesc: "घर या थोक व्यापार के लिए ताज़ा फसल सीधे खरीदें",

    selectBuyerType: "आप किस प्रकार के खरीदार हैं?",
    groceryBuyerTitle: "🛒 घरेलू / खुदरा खरीदार",
    groceryBuyerDesc: "दैनिक घरेलू उपयोग के लिए ताज़ी सब्ज़ियां, अनाज, फल",
    bulkBuyerTitle: "📦 थोक खरीदार",
    bulkBuyerDesc: "होटल, रेस्टोरेंट, दुकानदारों और थोक व्यापारियों के लिए (बड़ी मात्रा)",

    home: "होम",
    orders: "ऑर्डर",
    products: "उपज उत्पाद",
    earnings: "कमाई",
    profile: "प्रोफ़ाइल",
    cart: "कार्ट",
    requirements: "मांग / आवश्यकता",
    responses: "प्रतिक्रियाएं",
    deals: "सौदा / डील",

    welcomeFarmer: "नमस्ते, किसान भाई",
    onlineStatus: "ऑनलाइन (ऑर्डर प्राप्त करने के लिए तैयार)",
    offlineStatus: "ऑफलाइन (ऑर्डर बंद हैं)",
    toggleOnline: "ऑनलाइन / ऑफलाइन बदलें",
    todayEarnings: "आज की कमाई",
    ordersCompleted: "पूरे किए गए ऑर्डर",
    newOrderAlert: "🔔 नया ऑर्डर अनुरोध आया है!",
    accept: "हाँ – स्वीकार करें",
    reject: "नहीं – अस्वीकार",
    startDelivery: "🚚 डिलीवरी शुरू करें",
    reachedBuyer: "📍 खरीदार के स्थान पर पहुंचे",
    confirmDelivery: "✅ डिलीवरी पूर्ण",
    enterDeliveryOtp: "खरीदार का 4-अंकीय OTP दर्ज करें",
    bulkRequestsTitle: "📦 आपके नज़दीक थोक खरीदार की मांग",
    availableProducts: "मेरे उत्पाद / फसल",
    addProduct: "+ नई उपज जोड़ें",
    editProduct: "उपज संपादित करें",
    stock: "उपलब्ध स्टॉक",
    price: "मूल्य",
    perKg: "प्रति किलो",

    searchProduce: "ताज़ा फसल खोजें (जैसे: धान, टमाटर, प्याज़)...",
    categories: "श्रेणियां",
    allCategories: "सभी उत्पाद",
    grains: "अनाज और धान",
    vegetables: "सब्जियां",
    fruits: "फल",
    spices: "मसाले",
    dairy: "दूध और डेयरी",
    addToCart: "कार्ट में जोड़ें",
    viewCart: "कार्ट देखें",
    checkout: "ऑर्डर करने आगे बढ़ें",
    deliveryLocation: "डिलीवरी का पता",
    useCurrentLocation: "वर्तमान GPS स्थान उपयोग करें",
    estDeliveryTime: "अनुमानित डिलीवरी समय",
    placeOrder: "ऑर्डर करें",
    orderTotal: "कुल राशि",
    findingSellers: "🔍 नज़दीकी किसानों को खोज रहे हैं...",
    sellersNotified: "🔔 नज़दीकी किसानों को सूचना भेज दी गई है!",
    sellerFound: "✅ किसान मिल गए!",
    waitingSellerConfirm: "किसान की पुष्टि की प्रतीक्षा है...",
    orderAccepted: "🟢 किसान ने ऑर्डर स्वीकार कर लिया",
    sellerOnTheWay: "🚜 किसान आपके पते की ओर निकल चुके हैं",
    sellerArrived: "📍 किसान बाहर पहुंच चुके हैं",
    orderDelivered: "🎉 ऑर्डर सफलतापूर्वक डिलीवर हो गया!",
    trackOrder: "लाइव ट्रैकिंग देखें",
    contactSeller: "किसान से संपर्क करें",
    contactBuyer: "खरीदार से संपर्क करें",
    shareDeliveryOtpWithFarmer: "डिलीवरी के समय किसान को यह PIN बताएं",

    createBulkReq: "थोक मांग दर्ज करें",
    productName: "फसल / उत्पाद का नाम",
    quantityKg: "मात्रा (किलो में)",
    expectedPrice: "अपेक्षित मूल्य (₹/किलो) - वैकल्पिक",
    requiredDate: "आवश्यकता की तिथि",
    additionalNotes: "गुणवत्ता / पैकेजिंग विवरण",
    sendRequirement: "किसानों को मांग भेजें",
    bulkBroadcastSent: "✅ सभी नज़दीकी किसानों को सूचना भेज दी गई!",
    interestedFarmers: "सप्लाई करने को तैयार किसान",
    acceptDeal: "🤝 सौदा स्वीकार करें",
    dealAccepted: "✅ सौदा तय हुआ! फोन नंबर साझा किया गया।",
    phoneRevealedNote: "सीधी बातचीत के लिए फोन नंबर दोनों पक्षों को दिखा दिया गया है।",
    phoneHiddenNote: "सुरक्षा हेतु सौदा तय होने तक फोन नंबर छुपा रहता है।",
    buyerPhone: "खरीदार का फोन",
    sellerPhone: "किसान का फोन",
    canYouSupply: "क्या आप यह थोक मांग पूरी कर सकते हैं?",
    yesICanSupply: "हाँ – मैं सप्लाई कर सकता हूँ",
    noCannotSupply: "नहीं – छोड़ें",
    offeredPrice: "आपका प्रस्तावित मूल्य (₹/किलो)",
    supplyQty: "आप जितनी मात्रा दे सकते हैं (किलो)",
    submitOffer: "प्रस्ताव जमा करें",

    distanceAway: "दूरी पर",
    estArrival: "अनुमानित समय",
    minutes: "मिनट",
    km: "किमी",

    changeLanguage: "भाषा बदलें",
    switchUser: "यूज़र बदलें",
    demoMode: "डेमो मोड",
    resetDemo: "डेटा रीसेट करें",
    rating: "रेटिंग",
    status: "स्थिति",
    success: "सफल",
    cancel: "रद्द करें",
    save: "सहेजें",
    call: "कॉल करें",
    privacyBadge: "🔒 सुरक्षित गोपनीयता",
    directFromFarm: "खेत से सीधा ताज़ा",

    // Global Search
    searchPlaceholderGlobal: "उत्पाद, खेत, सक्रिय डील खोजें...",
    searchResults: "खोज परिणाम",
    searchAll: "सभी",
    searchProducts: "उत्पाद",
    searchFarms: "खेत और किसान",
    searchDeals: "थोक डील",
    noResultsFound: "कोई परिणाम नहीं मिला",
    trendingSearches: "लोकप्रिय खोज",
    quickAdd: "कार्ट में जोड़ें",
    viewDeal: "डील देखें",
    viewFarm: "खेत देखें"
  }
};
