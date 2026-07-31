<!DOCTYPE html>
<html lang="ar" dir="rtl" xmlns="http://www.w3.org/1999/xhtml">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@300;400;500;600;700&display=swap');
    </style>
</head>
<body>
    <table class="wrapper" role="presentation" width="100%" cellpadding="0" cellspacing="0">
        <tr>
            <td align="center">
                <table class="content" role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width: 600px;">
                    {{-- Header --}}
                    <tr>
                        <td>
                            @isset($header)
                                {{ $header }}
                            @else
                                @include('vendor.mail.html.header')
                            @endisset
                        </td>
                    </tr>

                    {{-- Body --}}
                    <tr>
                        <td class="body" style="background-color: #ffffff; border-radius: 0 0 12px 12px; padding: 32px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                <tr>
                                    <td style="font-family: 'Noto Sans Arabic', 'Tajawal', sans-serif; color: #334155;">
                                        {{ Illuminate\Mail\Markdown::parse($slot) }}
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    {{-- Subcopy --}}
                    @isset($subcopy)
                        <tr>
                            <td>
                                <table class="subcopy" role="presentation" width="100%" cellpadding="0" cellspacing="0">
                                    <tr>
                                        <td>
                                            {{ Illuminate\Mail\Markdown::parse($subcopy) }}
                                        </td>
                                    </tr>
                                </table>
                            </td>
                        </tr>
                    @endisset

                    {{-- Footer --}}
                    <tr>
                        <td>
                            @include('vendor.mail.html.footer')
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
