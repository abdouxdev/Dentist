<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
    <tr>
        <td class="panel" style="background-color: #f0fdfa; border-right: 4px solid #0891b2; border-radius: 8px; margin-bottom: 24px; padding: 16px 20px;">
            <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                    <td style="font-family: 'Noto Sans Arabic', 'Tajawal', sans-serif; color: #334155;">
                        {{ Illuminate\Mail\Markdown::parse($slot) }}
                    </td>
                </tr>
            </table>
        </td>
    </tr>
</table>
