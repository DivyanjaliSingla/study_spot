// // src/components/ZoomMeeting.jsx
// import React, { useEffect } from 'react'
// import { ZoomMtg } from '@zoomus/websdk'
// import { getZoomSignature } from '../services/zoomApi'

// // 1) Import the SDK's CSS
// import '@zoomus/websdk/dist/css/bootstrap.css'
// import '@zoomus/websdk/dist/css/react-select.css'

// // 2) Point at the CDN for static files and preload/prepare
// ZoomMtg.setZoomJSLib('https://source.zoom.us/2.9.9/lib', '/av') 
// ZoomMtg.preLoadWasm()
// ZoomMtg.prepareWebSDK()

// export default function ZoomMeeting({ meetingNumber, role, userName, userEmail, passWord }) {
//   useEffect(() => {
//     async function join() {
//       try {
//         // 3) Fetch your server-generated signature
//         const signature = await getZoomSignature(meetingNumber, role)

//         // 4) Initialize the Zoom meeting
//         ZoomMtg.init({
//           leaveUrl: window.location.href,
//           isSupportAV: true,
//           success: () => {
//             // 5) Join once init succeeds
//             ZoomMtg.join({
//               signature,
//               meetingNumber,
//               userName,
//               apiKey: process.env.REACT_APP_ZOOM_SDK_KEY,
//               userEmail,
//               passWord,           // if your meeting has a password
//               success: () => console.log('Zoom join success'),
//               error: (err) => console.error('Zoom join error:', err)
//             })
//           },
//           error: (err) => console.error('Zoom init error:', err),
//         })
//       } catch (err) {
//         console.error('Error getting signature or joining Zoom:', err)
//       }
//     }

//     join()
//   }, [meetingNumber, role, userName, userEmail, passWord])

//   return (
//     <div>
//       {/* Zoom will render into these automatically */}
//       <div id="zmmtg-root" />
//       <div id="aria-notify-area" />
//     </div>
//   )
// }
