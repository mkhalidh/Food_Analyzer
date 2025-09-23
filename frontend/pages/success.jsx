import { MdCheckCircle, MdContentCopy, MdCheck, MdLocalDining } from "react-icons/md";
import styles from "../styles/success.module.css";
import Image from "next/image";
import Head from "next/head";
import { useRouter } from "next/router";
import { useState, useEffect } from "react";
import { predictFoodImage } from "@/utils/requestHelper"; // FastAPI helper

const Success = () => {
  const router = useRouter();
  const { id, clientImg } = router.query;

  const [isCopied, setCopied] = useState(false);
  const [prediction, setPrediction] = useState(null);
  const [loadingPrediction, setLoadingPrediction] = useState(false);

  // Copy link to clipboard (Node.js backend)
  const handleCopyLinkClick = () => {
    navigator.clipboard.writeText(`http://localhost:5000/image/${id}`).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 4000);
    });
    console.log("The link has been copied");
  };

  // 🔹 Fetch FastAPI prediction on page load
  useEffect(() => {
    if (!router.isReady || !id || !clientImg) return;

    const fetchPrediction = async () => {
      setLoadingPrediction(true);
      try {
        // Create a direct fetch from the URL
        const response = await fetch(clientImg);
        const blob = await response.blob();
        const file = new File([blob], "image.jpg", { type: "image/jpeg" });
        
        console.log("Sending prediction request..."); // Debug log
        const result = await predictFoodImage(file);
        console.log("Prediction result:", result); // Debug log
        
        if (result) {
          setPrediction(result);
        }
      } catch (err) {
        console.error("Prediction error:", err);
        setPrediction({
          success: false,
          error: "Failed to predict image"
        });
      } finally {
        setLoadingPrediction(false);
      }
    };

    fetchPrediction();
  }, [router.isReady, id, clientImg]);

  return (
    <>
      <Head>
        <title>Image Upload was successful!</title>
      </Head>
      <main className={styles.container}>
        <MdCheckCircle size={80} color="#4BB543" />
        <h1>Uploaded Successfully!</h1>

        <div className={styles.imgContainer}>
          <Image
            src={clientImg || `/images/FSiE4wdXEAAGkRb.jpeg`} // fallback
            priority
            alt="The image uploaded from your device"
            width={375}
            height={500}
          />
        </div>

        <div className={styles.copyLinkContainer}>
          <p>{`http://localhost:5000/image/${id}`}</p>
          <button
            className={isCopied ? styles.btnCopied : styles.copyBtn}
            onClick={handleCopyLinkClick}
          >
            {isCopied ? <MdCheck /> : <MdContentCopy />}
          </button>
        </div>

        {/* 🔹 FastAPI Prediction Section */}
        <div className={styles.predictionContainer}>
          {loadingPrediction && (
            <div className={styles.predictionCard}>
              <div className={styles.loadingSpinner}></div>
              <p className={styles.loadingText}>Analyzing your food image...</p>
            </div>
          )}
          
          {prediction && prediction.success && (
            <div className={styles.predictionCard}>
              <div className={styles.predictionHeader}>
                <MdLocalDining className={styles.foodIcon} />
                <h2>Food Analysis</h2>
              </div>
              <div className={styles.predictionInfo}>
                <div className={styles.predictionItem}>
                  <span className={styles.label}>Detected Food:</span>
                  <span className={styles.value}>{prediction.food_name}</span>
                </div>
                <div className={styles.predictionItem}>
                  <span className={styles.label}>Confidence:</span>
                  <span className={styles.value}>{prediction.confidence}%</span>
                </div>
              </div>
            </div>
          )}
          
          {prediction && !prediction.success && (
            <div className={`${styles.predictionCard} ${styles.errorCard}`}>
              <MdError size={24} />
              <p>{prediction.error}</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
};

export default Success;


























// import { MdCheckCircle, MdContentCopy, MdCheck } from "react-icons/md";
// import styles from "../styles/success.module.css";
// import testImage from "../public/images/FSiE4wdXEAAGkRb.jpeg";
// import Image from "next/image";
// import Head from "next/head";
// import { useRouter } from "next/router";
// import { useState } from "react";

// const Success = () => {

//   const router = useRouter();
//   let {id, clientImg} = router.query;
//   let [isCopied, setCopied] = useState(false);

//   let handleCopyLinkClick = (e) => {
//     navigator.clipboard.writeText(`http://localhost:5000/image/${id}`).then(() => {
//     // navigator.clipboard.writeText(`https://image-uploader-f08q.onrender.com/image/${id}`).then(() => {
//       setCopied(true);
//       setTimeout(() => {
//         setCopied(false)
//       }, 4000);
//     })
//     console.log("The link has been copied")
//   }
  
//   return (
//     <>
//       <Head>
//         <title>Image Upload was successful!</title>
//       </Head>
//       <main className={styles.container}>
//         <MdCheckCircle />
//         <h1>Uploaded Successfully!</h1>
//         <div className={styles.imgContainer}>
//           <Image
//             src={clientImg} priority
//             alt="The image uploaded from your device"
//             width={375}
//             height={500}
//           />
//         </div>
//         <div className={styles.copyLinkContainer}>
//           <p>{`https://image-uploader-f08q.onrender.com/image/${id}`}</p>
//           <button className={isCopied ? styles.btnCopied : styles.copyBtn} onClick={(e) => handleCopyLinkClick(e)}>
//             {isCopied ? <MdCheck /> : <MdContentCopy /> } 
//           </button>
//         </div>
//       </main>
//     </>
//   );
// }

// export default Success;