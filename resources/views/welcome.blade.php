<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>University Portal</title>
    <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="{{ mix('css/app.css') }}">
</head>
<body style="margin:0; font-family:'Nunito',sans-serif; background:#f7fafc;">
    <noscript>
        <div style="padding:2rem; text-align:center; color:#b91c1c; background:#fff3f3;">
            <h2>JavaScript Required</h2>
            <p>This application requires JavaScript to run. Please enable JavaScript in your browser.</p>
        </div>
    </noscript>
    <div id="react-app"></div>
    <script src="{{ mix('js/app.js') }}"></script>
</body>
</html>
