// import { useEffect } from 'react';
// import { useNavigate, useSearchParams } from 'react-router-dom';

// export default function VerifyEmail() {
//   const [params] = useSearchParams();
//   const navigate = useNavigate();

//   useEffect(() => {
//     const verify = async () => {
//       const token = params.get('token');
//       const email = params.get('email');
//       if (!token || !email) return;

//       try {
//         const res = await fetch(`http://localhost:5000/api/auth/verify-email?token=${token}&email=${email}`);
//         const data = await res.json();

//         if (res.ok) {
//           alert(data.message);
//           navigate('/login');
//         } else {
//           alert(data.message || 'Verification failed');
//         }
//       } catch (err) {
//         alert('Something went wrong');
//       }
//     };
//     verify();
//   }, []);

//   return <div className="p-6 text-center">Verifying Email...</div>;
// }
