/*
 Privacy.jsx: the privacy page (/privacy)
 it says what AgoraNote stores, where, and how to delete it
 anyone can open it, signed in or not (see App.jsx), so people can read it before creating an account

 the page is long prose with links in it, so it is written out once per language here instead of being cut into i18n.js texts
 keep both versions saying the same, and keep them true: when the setup changes (database host, AI provider), change this page with it
*/
import { Link } from "react-router-dom";
import { language } from "../i18n.js";

export default function Privacy() {
  return (
    <article className="prose privacy">
      {language === "el" ? <PrivacyGreek /> : <PrivacyEnglish />}
      <p className="muted small">
        {language === "el" ? "Τελευταία ενημέρωση: 26 Νοεμβρίου 2026" : "Last updated: 26 November 2026"}
      </p>
      <p>
        <Link to="/">{language === "el" ? "Πίσω στο AgoraNote" : "Back to AgoraNote"}</Link>
      </p>
    </article>
  );
}

function PrivacyEnglish() {
  return (
    <>
      <h1>Privacy</h1>
      <p>
        This page explains what AgoraNote stores about you, where it is kept and how to delete it.
        AgoraNote shows no ads, doesn't sell or share your data and uses no analytics or tracking.
      </p>

      <h2>Your account: Clerk</h2>
      <p>
        Signing in is handled by <a href="https://clerk.com/legal/privacy">Clerk</a>, a company based
        in the United States. Clerk stores your account data which includes your email address, your name 
        and picture if you add them, your password or the account you sign in with (such as Google)
        and a list of the devices you are signed in on. AgoraNote never sees your password.
      </p>
      <p>
        AgoraNote's own database keeps only the ID that Clerk gives your account and your email address,
        so it knows which study sets are yours.
      </p>

      <h2>Your study material: Cloudflare R2 and AgoraNote's database</h2>
      <p>
        The files you upload (documents and recordings) are stored in{" "}
        <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare R2</a>, an online storage
        service in a private space that only AgoraNote's servers can open.
        The written transcripts of your recordings are also kept there.
      </p>
      <p>AgoraNote's database stores:</p>
      <ul>
        <li>The text taken from your files or pasted in and the names and sizes of your files.</li>
        <li>
          Everything made from your files like chapters, summaries, key concepts, flashcards, study aids and quiz
          questions.
        </li>
        <li>Your quiz answers, points and progression.</li>
        <li>Your display settings and language preference.</li>
        <li>
          When you created each study set in the last 24 hours, used for the daily limit on new study sets.
          This is kept for 24 hours even if you delete that set.
        </li>
      </ul>
      <p>
        Other AgoraNote users can not see any of this infromation. As with any website, the people who run AgoraNote 
        can technically open the stored data. The servers also keep technical logs (for example, which
        address asked for which page and when) to find and fix issues.
      </p>
      <p>
        AgoraNote's servers and its database are hosted by{" "}
        <a href="https://railway.com/legal/privacy">Railway</a>, a company based in the United States,
        in its data centre in the Netherlands (EU).
      </p>

      <h2>How your material is processed: OpenAI</h2>
      <p>
        AgoraNote uses AI models from <a href="https://openai.com/policies/privacy-policy/">OpenAI</a>,
        a company based in the United States, to turn recordings into text, split your material into
        chapters and write the study material and quiz questions. Files, recordings and typed
        text are sent to OpenAI in order to produce the study set material.
      </p>
      <p>
        OpenAI does not use what AgoraNote sends to train its AI models. It may keep the text for up to
        30 days to detect misuse of its service and then deletes it. Recordings sent to be turned into
        text are not kept.
      </p>

      <h2>In your browser</h2>
      <ul>
        <li>
          Your display settings and language are saved in your browser, so they apply straight away, even before you sign in.
        </li>
        <li>
          Clerk keeps you signed in with cookies. They are needed for signing in and are not used for tracking.
        </li>
      </ul>

      <h2>How long it is kept, and how to delete it</h2>
      <p>Your material is kept until you delete it.</p>
      <ul>
        <li>
          <strong>One study set:</strong> open it and choose "Delete study set". Its files, transcripts
          and everything made from it are deleted right away.
        </li>
        <li>
          <strong>Your whole account:</strong> open the account menu at the top right, choose "Manage
          account" then delete your account under "Security". Clerk deletes your account and AgoraNote
          deletes all your study sets, files and progress.
        </li>
      </ul>
    </>
  );
}

//same as PrivacyEnglish but in Greek, the button names are the ones the Greek interface shows (Clerk's own menu included)
function PrivacyGreek() {
  return (
    <>
      <h1>Απόρρητο</h1>
      <p>
        Αυτή η σελίδα εξηγεί τι αποθηκεύει το AgoraNote για εσάς, πού φυλάσσεται και πώς μπορείτε να το
        διαγράψετε. Το AgoraNote δεν δείχνει διαφημίσεις, δεν πουλά και δεν μοιράζεται τα δεδομένα σας
        και δεν χρησιμοποιεί εργαλεία ανάλυσης ή παρακολούθησης.
      </p>

      <h2>Ο λογαριασμός σας: Clerk</h2>
      <p>
        Τη σύνδεση τη διαχειρίζεται η <a href="https://clerk.com/legal/privacy">Clerk</a>, μια εταιρεία με
        έδρα στις Ηνωμένες Πολιτείες. Η Clerk αποθηκεύει τον λογαριασμό σας τη διεύθυνση email σας, το
        όνομα και τη φωτογραφία σας αν τα προσθέσετε, τον κωδικό σας ή τον λογαριασμό με τον οποίο
        συνδέεστε (π.χ. Google), και μια λίστα με τις συσκευές στις οποίες είστε συνδεδεμένοι. 
        Το AgoraNote δεν βλέπει ποτέ τον κωδικό σας.
      </p>
      <p>
        Η βάση δεδομένων του AgoraNote κρατά μόνο το αναγνωριστικό που δίνει η Clerk στον λογαριασμό σας
        και τη διεύθυνση email σας, ώστε να ξέρει ποια σετ μελέτης είναι δικά σας.
      </p>

      <h2>Το υλικό μελέτης σας: Cloudflare R2 και η βάση δεδομένων του AgoraNote</h2>
      <p>
        Τα αρχεία που ανεβάζετε (έγγραφα και ηχογραφήσεις) αποθηκεύονται στο R2 της{" "}
        <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a>, μια υπηρεσία αποθήκευσης στο
        διαδίκτυο, σε έναν ιδιωτικό χώρο που μόνο οι διακομιστές του AgoraNote μπορούν να ανοίξουν.
        Εκεί φυλάσσονται και οι γραπτές απομαγνητοφωνήσεις των ηχογραφήσεών σας.
      </p>
      <p>Η βάση δεδομένων του AgoraNote αποθηκεύει:</p>
      <ul>
        <li>
          Το κείμενο που προέρχεται από τα αρχεία σας ή που επικολλήσατε και τα ονόματα και τα μεγέθη των αρχείων σας.
        </li>
        <li>
          Ότι δημιουργείται από αυτό δηλαδη κεφάλαια, περιλήψεις, βασικές έννοιες, κάρτες ερωτήσεων, βοηθήματα
          μελέτης και ερωτήσεις κουίζ.
        </li>
        <li>Τις απαντήσεις σας στα κουίζ, τους πόντους και την πρόοδό σας.</li>
        <li>Τις ρυθμίσεις εμφάνισης και τη γλώσσα που έχετε θέσει.</li>
        <li>
          Πότε δημιουργήσατε κάθε σετ μελέτης τις τελευταίες 24 ώρες, για το ημερήσιο όριο νέων σετ μελέτης.
          Αυτό φυλάσσεται για 24 ώρες ακόμη κι αν διαγράψετε το σετ που δημιουργήσατε.
        </li>
      </ul>
      <p>
        Οι άλλοι χρήστες του AgoraNote δεν μπορούν να δουν τίποτα από αυτά. Όπως σε κάθε ιστότοπο, όσοι
        λειτουργούν το AgoraNote έχουν τεχνικά πρόσβαση στα αποθηκευμένα δεδομένα. Οι διακομιστές κρατούν
        επίσης τεχνικά αρχεία καταγραφής (για παράδειγμα, ποια διεύθυνση ζήτησε ποια σελίδα και πότε) για
        τον εντοπισμό και τη διόρθωση προβλημάτων.
      </p>
      <p>
        Οι διακομιστές και η βάση δεδομένων του AgoraNote φιλοξενούνται από τη{" "}
        <a href="https://railway.com/legal/privacy">Railway</a>, μια εταιρεία με έδρα στις Ηνωμένες
        Πολιτείες, στο κέντρο δεδομένων της στην Ολλανδία (ΕΕ).
      </p>

      <h2>Πώς επεξεργάζεται το υλικό σας: OpenAI</h2>
      <p>
        Το AgoraNote χρησιμοποιεί μοντέλα AI της{" "}
        <a href="https://openai.com/policies/privacy-policy/">OpenAI</a>, μιας εταιρείας με έδρα στις
        Ηνωμένες Πολιτείες, για να μετατρέψει τις ηχογραφήσεις σε κείμενο, να χωρίσει το υλικό σας σε
        κεφάλαια και να γράψει το υλικό μελέτης και τις ερωτήσεις των κουίζ. Για τον σκοπό αυτό, 
        οι ηχογραφήσεις σας και το κείμενο του υλικού σας στέλνονται στην OpenAI.
      </p>
      <p>
        Η OpenAI δεν χρησιμοποιεί όσα στέλνει το AgoraNote για να εκπαιδεύσει τα μοντέλα AI της. 
        Μπορεί να κρατήσει το κείμενο για έως 30 ημέρες, για τον εντοπισμό κατάχρησης της υπηρεσίας της, 
        και μετά το διαγράφει. Οι ηχογραφήσεις που στέλνονται για μετατροπή σε κείμενο δεν φυλάσσονται.
      </p>

      <h2>Στο πρόγραμμα περιήγησής σας</h2>
      <ul>
        <li>
          Οι ρυθμίσεις εμφάνισης και η γλώσσα σας αποθηκεύονται στο πρόγραμμα περιήγησής σας,
          ώστε να ισχύουν αμέσως, ακόμη και πριν συνδεθείτε.
        </li>
        <li>
          Η Clerk σάς κρατά συνδεδεμένους με cookies. Χρειάζονται για τη σύνδεση και δεν χρησιμοποιούνται για παρακολούθηση.
        </li>
      </ul>

      <h2>Πόσο καιρό φυλάσσεται και πώς διαγράφεται</h2>
      <p>Το υλικό σας φυλάσσεται μέχρι να το διαγράψετε.</p>
      <ul>
        <li>
          <strong>Ένα σετ μελέτης:</strong> Ανοίξτε το και επιλέξτε «Διαγραφή σετ μελέτης». 
          Τα αρχεία του, οι απομαγνητοφωνήσεις και ό,τι δημιουργήθηκε από αυτό διαγράφονται αμέσως.
        </li>
        <li>
          <strong>Ολόκληρος ο λογαριασμός σας:</strong> Ανοίξτε το μενού λογαριασμού πάνω δεξιά,
          επιλέξτε «Διαχείριση λογαριασμού» και διαγράψτε τον λογαριασμό σας στην ενότητα «Ασφάλεια».
          Η Clerk διαγράφει τον λογαριασμό σας και το AgoraNote διαγράφει όλα τα σετ μελέτης, 
          τα αρχεία και την πρόοδό σας.
        </li>
      </ul>
    </>
  );
}
