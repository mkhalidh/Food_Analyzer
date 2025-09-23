import { useState, useEffect } from 'react';
import { 
  MdFileUpload, 
  MdSearch, 
  MdAssessment, 
  MdRestaurantMenu,
  MdInfo,
  MdWarning,
  MdShare,
  MdContentCopy // Add copy icon
} from 'react-icons/md';
import styles from './WelcomeModal.module.css';

const SUPPORTED_FOODS = [
  'Apple pie', 'Baby back ribs', 'Baklava', 'Beef carpaccio', 'Beef tartare',
  'Beet salad', 'Beignets', 'Bibimbap', 'Bread pudding', 'Breakfast burrito',
  'Bruschetta', 'Caesar salad', 'Cannoli', 'Caprese salad', 'Carrot cake',
  'Ceviche', 'Cheesecake', 'Cheese plate', 'Chicken curry', 'Chicken quesadilla',
  'Chicken wings', 'Chocolate cake', 'Chocolate mousse', 'Churros', 'Clam chowder',
  'Club sandwich', 'Crab cakes', 'Creme brulee', 'Croque madame', 'Cup cakes',
  'Deviled eggs', 'Donuts', 'Dumplings', 'Edamame', 'Eggs benedict',
  'Escargots', 'Falafel', 'Filet mignon', 'Fish and chips', 'Foie gras',
  'French fries', 'French onion soup', 'French toast', 'Fried calamari', 'Fried rice',
  'Frozen yogurt', 'Garlic bread', 'Gnocchi', 'Greek salad', 'Grilled cheese sandwich',
  'Grilled salmon', 'Guacamole', 'Gyoza', 'Hamburger', 'Hot and sour soup',
  'Hot dog', 'Huevos rancheros', 'Hummus', 'Ice cream', 'Lasagna',
  'Lobster bisque', 'Lobster roll sandwich', 'Macaroni and cheese', 'Macarons', 'Miso soup',
  'Mussels', 'Nachos', 'Omelette', 'Onion rings', 'Oysters',
  'Pad thai', 'Paella', 'Pancakes', 'Panna cotta', 'Peking duck',
  'Pho', 'Pizza', 'Pork chop', 'Poutine', 'Prime rib',
  'Pulled pork sandwich', 'Ramen', 'Ravioli', 'Red velvet cake', 'Risotto',
  'Samosa', 'Sashimi', 'Scallops', 'Seaweed salad', 'Shrimp and grits',
  'Spaghetti bolognese', 'Spaghetti carbonara', 'Spring rolls', 'Steak', 'Strawberry shortcake',
  'Sushi', 'Tacos', 'Takoyaki', 'Tiramisu', 'Tuna tartare',
  'Waffles'
];

const WelcomeModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showFoods, setShowFoods] = useState(false);
  const [copiedFood, setCopiedFood] = useState(null);

  useEffect(() => {
    // Show modal on component mount
    setIsOpen(true);
  }, []);

  const handleClose = () => setIsOpen(false);
  const toggleFoods = () => setShowFoods(!showFoods);

  // Add copy function
  const handleCopyFood = (food) => {
    navigator.clipboard.writeText(food).then(() => {
      setCopiedFood(food);
      setTimeout(() => setCopiedFood(null), 2000); // Reset after 2 seconds
    });
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.header}>
          <MdRestaurantMenu size={24} />
          <h2>Welcome to Food Image Analyzer!</h2>
        </div>
        
        <div className={styles.content}>
          <h3>What can you do here?</h3>
          <ul>
            <li>
              <MdFileUpload size={20} />
              <span>Upload any food image</span>
            </li>
            <li>
              <MdSearch size={20} />
              <span>Get instant AI-powered food recognition</span>
            </li>
            <li>
              <MdAssessment size={20} />
              <span>See confidence scores for predictions</span>
            </li>
            <li>
              <MdShare size={20} />
              <span>Share your analyzed food images with others via custom URL</span>
            </li>
          </ul>

          <div className={styles.requirements}>
            <h4>Instructions:</h4>
            <ul>
              <li>
                <MdInfo size={16} />
                <span>Supported formats: JPEG, JPG, PNG, SVG, or GIF</span>
              </li>
              <li>
                <MdWarning size={16} />
                <span>Please upload food images only. Images containing people may affect the accuracy of results.</span>
              </li>
              <li>
                <MdShare size={16} />
                <span>After uploading, you'll get a shareable link to your analyzed image</span>
              </li>
            </ul>
          </div>
          
          <div className={styles.note}>
            <MdInfo size={20} />
            <p>
              This model was custom trained to recognize {SUPPORTED_FOODS.length} specific food items. 
              <button className={styles.linkButton} onClick={toggleFoods}>
                {showFoods ? 'Hide supported foods' : 'View supported foods'}
              </button>
            </p>
          </div>

          {showFoods && (
            <div className={styles.foodList}>
              <h4>Supported Foods ({SUPPORTED_FOODS.length})</h4>
              <p className={styles.copyHint}>Click on any food to copy its name</p>
              <div className={styles.foods}>
                {SUPPORTED_FOODS.map((food, index) => (
                  <div
                    key={index}
                    className={`${styles.foodItem} ${copiedFood === food ? styles.copied : ''}`}
                    onClick={() => handleCopyFood(food)}
                    title="Click to copy"
                  >
                    <span>{food}</span>
                    {copiedFood === food && (
                      <span className={styles.copiedIndicator}>Copied!</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <button className={styles.closeButton} onClick={handleClose}>
          Got it!
        </button>
      </div>
    </div>
  );
};

export default WelcomeModal;