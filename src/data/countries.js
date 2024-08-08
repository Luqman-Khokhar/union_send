import india from '../images/places/india.webp';
import mexico from '../images/places/mexico.webp';
import philippines from '../images/places/philippines.webp';
import pakistan from '../images/places/pakistan.webp';
import nigeria from '../images/places/nigeria.webp';
import morocco from '../images/places/morocco.webp';
import egypt from '../images/places/egypt.webp';
import indonesia from '../images/places/indonesia.webp';
import kenya from '../images/places/kenya.webp';
import brazil from '../images/places/brazil.webp';
import bangladesh from '../images/places/bangladesh.webp';
import vietnam from '../images/places/vietnam.webp';

// `focus` is the object-position that keeps the subject inside the wide strip in the headline.
export const COUNTRIES = [
  { id: 'bangladesh', name: 'Bangladesh', currency: 'BDT', money: 'taka', place: 'Ahsan Manzil, Dhaka', photo: bangladesh, focus: '50% 48%' },
  { id: 'brazil', name: 'Brazil', currency: 'BRL', money: 'reais', place: 'Sugarloaf, Rio de Janeiro', photo: brazil, focus: '50% 30%' },
  { id: 'egypt', name: 'Egypt', currency: 'EGP', money: 'pounds', place: 'Pyramids of Giza', photo: egypt, focus: '50% 58%' },
  { id: 'india', name: 'India', currency: 'INR', money: 'rupees', place: 'Back Bay, Mumbai', photo: india, focus: '50% 62%' },
  { id: 'indonesia', name: 'Indonesia', currency: 'IDR', money: 'rupiah', place: 'Borobudur, Java', photo: indonesia, focus: '50% 62%' },
  { id: 'kenya', name: 'Kenya', currency: 'KES', money: 'shillings', place: 'Nairobi skyline', photo: kenya, focus: '50% 54%' },
  { id: 'mexico', name: 'Mexico', currency: 'MXN', money: 'pesos', place: 'Xochimilco, Mexico City', photo: mexico, focus: '60% 50%' },
  { id: 'morocco', name: 'Morocco', currency: 'MAD', money: 'dirhams', place: 'Chefchaouen', photo: morocco, focus: '50% 55%' },
  { id: 'nigeria', name: 'Nigeria', currency: 'NGN', money: 'naira', place: 'Ikoyi, Lagos', photo: nigeria, focus: '50% 48%' },
  { id: 'pakistan', name: 'Pakistan', currency: 'PKR', money: 'rupees', place: 'Badshahi Mosque, Lahore', photo: pakistan, focus: '50% 45%' },
  { id: 'philippines', name: 'Philippines', currency: 'PHP', money: 'pesos', place: 'Manila', photo: philippines, focus: '50% 32%' },
  { id: 'vietnam', name: 'Vietnam', currency: 'VND', money: 'dong', place: 'Ho Chi Minh City', photo: vietnam, focus: '50% 52%' },
];

export const SEND_CURRENCIES = ['USD', 'EUR', 'GBP', 'CAD', 'AUD', 'AED', 'SAR', 'SGD'];

export const findCountry = (id) => COUNTRIES.find((country) => country.id === id) || COUNTRIES[0];
