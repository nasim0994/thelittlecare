import axios from 'axios';
import { SMSConfig } from '../modules/smsConfig/smsConfigModel';

export const sendSMSByMimSMS = async ({
  phone,
  message,
}: {
  phone: string;
  message: string;
}) => {
  const url = 'https://api.mimsms.com/api/SmsSending/DSMS';

  const smsConfig = await SMSConfig.findOne();

  if (smsConfig?.userName && smsConfig?.apiKey && smsConfig?.senderId) {
    const payload = {
      UserName: smsConfig?.userName || '',
      Apikey: smsConfig?.apiKey || '',
      SenderName: smsConfig?.senderId || '',
      TransactionType: 'D',
      SmsData: [
        {
          MobNumber: `88${phone}`,
          Message: message,
        },
      ],
    };

    const response = await axios.post(url, payload, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (response?.data?.statusCode == '200') {
      console.log('SMS sent successfully');
    } else {
      console.log(
        'Failed to send SMS:',
        response?.data?.responseResult || 'Sms sending failed',
      );
    }

    return response.data;
  } else {
    console.log('SMS config not found!');
  }
};
