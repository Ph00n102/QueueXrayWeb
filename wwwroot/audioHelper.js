window.PlayAudioFile = (src) => {
    var audio = document.getElementById('player');
    if (audio != null) {
        var audioSource = document.getElementById('playerSource');
        if (audioSource != null) {
            audioSource.src = src;
            audio.load();
            audio.play();
        }
    }
}
window.audioHelper = {
    announceQueue3: function (queueNumber, patientName, department, spotPlace, rate, pitch, volume) {
        console.log('Announcing queue:', {
            queueNumber,
            patientName,
            department,
            spotPlace,
            rate,
            pitch,
            volume
        });
    
        const queueConfig = {
            "นัดเอาซเรย์": ["10", "1"],
            "ตรวจเอกซเรย์พิเศษ": ["20", "2"],
            "ตรวจเอกซเรย์ทั่วไป": ["30", "3"],
            "ขอ/ลง ข้อมูลทางรังสี": ["40", "4"]
        };
        
        // ✅ แก้ไข: ใช้ department เพื่อหา prefix
        function getQueueDisplayText(department, queueNumber) {
            let displayText = "";
            
            for (const [key, value] of Object.entries(queueConfig)) {
                if (department && department.startsWith(key)) {
                    const prefix = queueNumber < 10 ? value[0] : value[1];
                    displayText = `${prefix}${queueNumber}`;
                    break;
                }
            }
            
            // ✅ ถ้าไม่เจอใน config ให้ใช้ค่าเดิม
            if (!displayText) {
                displayText = queueNumber.toString();
            }
            
            return displayText;
        }
    
        // ✅ เรียกใช้ฟังก์ชันด้วย parameter ที่มี
        const displayText = getQueueDisplayText(department, queueNumber);
        console.log('Calculated display text:', displayText);
        
        let xxx;
        if (queueNumber < 10) {
            xxx = `${spotPlace}0${queueNumber}`;
        } else {
            xxx = `${spotPlace}${queueNumber}`;
        }
    
        // ฟังก์ชันแปลงตัวเลขให้อ่านทีละตัว
        function formatNumberForSpeech(number) {
            const numStr = number.toString();
            let result = [];
            
            const thaiDigits = {
                '0': 'ศูนย์',
                '1': 'หนึ่ง',
                '2': 'สอง',
                '3': 'สาม',
                '4': 'สี่',
                '5': 'ห้า',
                '6': 'หก',
                '7': 'เจ็ด',
                '8': 'แปด',
                '9': 'เก้า'
            };
            
            for (let i = 0; i < numStr.length; i++) {
                const digit = numStr[i];
                result.push(thaiDigits[digit] || digit);
            }
            
            return result.join(' ');
        }
    
        // ฟังก์ชันแยกเฉพาะตัวเลขทีละตัว
        function formatQueueText(text) {
            let result = [];
            let currentLetters = '';
            
            for (let i = 0; i < text.length; i++) {
                const char = text[i];
                
                if (char >= '0' && char <= '9') {
                    if (currentLetters) {
                        result.push(currentLetters);
                        currentLetters = '';
                    }
                    result.push(char);
                } else {
                    currentLetters += char;
                }
            }
            
            if (currentLetters) {
                result.push(currentLetters);
            }
            
            return result.join(' ');
        }
    
        // ✅ ใช้ displayText ที่คำนวณได้แล้ว
        const formattedNumber = formatNumberForSpeech(displayText);
        const formattedXXX = formatQueueText(xxx);
        
        // ✅ สร้างข้อความประกาศ
        const message = `ขอเชิญคิวที่ ${formattedNumber} ที่ห้อง ${spotPlace}`;
        const repeatedMessage = `${message} , ${message}`;
        
        console.log('Formatted number:', formattedNumber);
        console.log('Repeated message:', repeatedMessage);
        
        // ใช้ Web Speech API
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
    
            const speech = new SpeechSynthesisUtterance(repeatedMessage);
            speech.lang = 'th-TH';
            
            speech.rate = rate || 0.7;
            speech.pitch = pitch || 1.0;
            speech.volume = volume || 1.0;
    
            speech.onstart = function() {
                console.log('Speech started (2 rounds)');
            };
    
            speech.onend = function() {
                console.log('Speech ended (2 rounds completed)');
            };
    
            speech.onerror = function(event) {
                console.error('Speech error:', event.error);
            };
    
            window.speechSynthesis.speak(speech);
            
        } else {
            console.warn('Web Speech API not supported in this browser');
            console.log('Would announce:', repeatedMessage);
        }
        
        return true;
    },
    announceQueue2: function(queueNumber, patientName, department, spotPlace, rate, pitch, volume) {
        console.log('Announcing queue:', {
            queueNumber,
            patientName,
            department,
            spotPlace,
            rate,
            pitch,
            volume
        });
    
        const queueConfig = {
            "นัดเอาซเรย์": ["10", "1"],
            "ตรวจเอกซเรย์พิเศษ": ["20", "2"],
            "ตรวจเอกซเรย์ทั่วไป": ["30", "3"],
            "ขอ/ลง ข้อมูลทางรังสี": ["40", "4"]
        };
        
        // ✅ แก้ไข: ใช้ department เพื่อหา prefix
        function getQueueDisplayText(department, queueNumber) {
            let displayText = "";
            
            for (const [key, value] of Object.entries(queueConfig)) {
                if (department && department.startsWith(key)) {
                    const prefix = queueNumber < 10 ? value[0] : value[1];
                    displayText = `${prefix}${queueNumber}`;
                    break;
                }
            }
            
            // ✅ ถ้าไม่เจอใน config ให้ใช้ค่าเดิม
            if (!displayText) {
                displayText = queueNumber.toString();
            }
            
            return displayText;
        }
    
        // ✅ เรียกใช้ฟังก์ชันด้วย parameter ที่มี
        const displayText = getQueueDisplayText(department, queueNumber);
        console.log('Calculated display text:', displayText);
        
        let xxx;
        if (queueNumber < 10) {
            xxx = `${spotPlace}0${queueNumber}`;
        } else {
            xxx = `${spotPlace}${queueNumber}`;
        }
    
        // ฟังก์ชันแปลงตัวเลขให้อ่านทีละตัว
        function formatNumberForSpeech(number) {
            const numStr = number.toString();
            let result = [];
            
            const thaiDigits = {
                '0': 'ศูนย์',
                '1': 'หนึ่ง',
                '2': 'สอง',
                '3': 'สาม',
                '4': 'สี่',
                '5': 'ห้า',
                '6': 'หก',
                '7': 'เจ็ด',
                '8': 'แปด',
                '9': 'เก้า'
            };
            
            for (let i = 0; i < numStr.length; i++) {
                const digit = numStr[i];
                result.push(thaiDigits[digit] || digit);
            }
            
            return result.join(' ');
        }
    
        // ฟังก์ชันแยกเฉพาะตัวเลขทีละตัว
        function formatQueueText(text) {
            let result = [];
            let currentLetters = '';
            
            for (let i = 0; i < text.length; i++) {
                const char = text[i];
                
                if (char >= '0' && char <= '9') {
                    if (currentLetters) {
                        result.push(currentLetters);
                        currentLetters = '';
                    }
                    result.push(char);
                } else {
                    currentLetters += char;
                }
            }
            
            if (currentLetters) {
                result.push(currentLetters);
            }
            
            return result.join(' ');
        }
    
        // ✅ ใช้ displayText ที่คำนวณได้แล้ว
        const formattedNumber = formatNumberForSpeech(displayText);
        const formattedXXX = formatQueueText(xxx);
        
        // ✅ สร้างข้อความประกาศ
        const message = `ขอเชิญคิวที่ ${formattedNumber} ที่ช่องบริการ ${spotPlace}`;
        const repeatedMessage = `${message} , ${message}`;
        
        console.log('Formatted number:', formattedNumber);
        console.log('Repeated message:', repeatedMessage);
        
        // ใช้ Web Speech API
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
    
            const speech = new SpeechSynthesisUtterance(repeatedMessage);
            speech.lang = 'th-TH';
            
            speech.rate = rate || 0.7;
            speech.pitch = pitch || 1.0;
            speech.volume = volume || 1.0;
    
            speech.onstart = function() {
                console.log('Speech started (2 rounds)');
            };
    
            speech.onend = function() {
                console.log('Speech ended (2 rounds completed)');
            };
    
            speech.onerror = function(event) {
                console.error('Speech error:', event.error);
            };
    
            window.speechSynthesis.speak(speech);
            
        } else {
            console.warn('Web Speech API not supported in this browser');
            console.log('Would announce:', repeatedMessage);
        }
        
        return true;
    },
    
    // ตรวจสอบว่ากำลังพูดอยู่หรือไม่
    isSpeaking: function() {
        if ('speechSynthesis' in window) {
            return window.speechSynthesis.speaking;
        }
        return false;
    },
    
    // ตรวจสอบว่า browser รองรับ Web Speech API หรือไม่
    isSpeechSupported: function() {
        return 'speechSynthesis' in window;
    }
};