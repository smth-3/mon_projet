<!-- admin/certificates/course_certificate.blade.php -->
<!DOCTYPE html>
<html>
<head>
    <title>Certificat de Complétion</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            margin: 0;
            padding: 0;
            background-color: #f5f5f5;
        }
        .certificate-container {
            width: 800px;
            height: 600px;
            margin: 50px auto;
            border: 10px solid #a3bcf5;
            padding: 20px;
            box-shadow: 0 0 20px rgba(0, 0, 0, 0.1);
            background-color: #ffffff;
            position: relative;
            text-align: center;
        }
        .header {
            color: #4b5563;
            margin-bottom: 20px;
        }
        .header h1 {
            font-size: 36px;
            font-weight: bold;
            color: #1f2937;
            margin-bottom: 10px;
        }
        .header h2 {
            font-size: 24px;
            color: #6b7280;
        }
        .content {
            margin-top: 40px;
        }
        .content p {
            font-size: 18px;
            color: #4b5563;
            line-height: 1.6;
        }
        .user-name {
            font-size: 48px;
            font-weight: bold;
            color: #1f2937;
            margin: 20px 0;
        }
        .course-title {
            font-size: 32px;
            font-weight: bold;
            color: #4f46e5;
            margin-top: 20px;
        }
        .footer {
            position: absolute;
            bottom: 40px;
            left: 0;
            right: 0;
            display: flex;
            justify-content: space-around;
            align-items: center;
            padding: 0 50px;
        }
        .signature-box {
            text-align: center;
        }
        .signature-box .line {
            width: 200px;
            height: 2px;
            background-color: #4b5563;
            margin: 10px auto;
        }
        .signature-box p {
            margin: 0;
            font-size: 14px;
            color: #6b7280;
        }
    </style>
</head>
<body>
    <div class="certificate-container">
        <div class="header">
            <h1>CERTIFICAT DE COMPLÉTION</h1>
            <h2>Ce certificat est décerné à</h2>
        </div>
        
        <div class="content">
            <p class="user-name">{{ $user->name }}</p>
            <p>Pour avoir terminé avec succès le cours :</p>
            <p class="course-title">{{ $course->title_fr }}</p>
        </div>
        
        <div class="footer">
            <div class="signature-box">
                <div class="line"></div>
                <p>Date de Complétion :</p>
                <p>{{ $issue_date->format('d/m/Y') }}</p>
            </div>
            <div class="signature-box">
                <div class="line"></div>
                <p>Signature de l'Instructeur</p>
            </div>
        </div>
    </div>
</body>
</html>
