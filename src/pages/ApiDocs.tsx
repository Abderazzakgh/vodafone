import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import AppNavigation from "@/components/AppNavigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Copy, Check, FileCode, Loader2 } from "lucide-react";
import { toast } from "sonner";

const ApiDocs = () => {
  const navigate = useNavigate();
  const [userId, setUserId] = useState("");
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        navigate("/auth");
        return;
      }
      setUserId(user.id);
    } catch (error) {
      console.error("Auth check error:", error);
      navigate("/auth");
    } finally {
      setLoading(false);
    }
  };

  const copyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(index);
    toast.success("تم نسخ الكود بنجاح");
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const curlExample = `curl -X POST "${window.location.origin}/functions/v1/receive-sms" \\
  -H "Content-Type: application/json" \\
  -d '{
    "user_id": "${userId}",
    "from": "Vodafone",
    "message": "تم استلام 500 جنيه من 01012345678. الرصيد الحالي: 2500 جنيه. رقم الموقف: 1234567890",
    "timestamp": "2025-12-01T10:30:00Z"
  }'`;

  const javascriptExample = `const response = await fetch("${window.location.origin}/functions/v1/receive-sms", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    user_id: "${userId}",
    from: "Vodafone",
    message: "تم استلام 500 جنيه من 01012345678. الرصيد الحالي: 2500 جنيه. رقم الموقف: 1234567890",
    timestamp: new Date().toISOString()
  })
});

const data = await response.json();
console.log(data);`;

  const pythonExample = `import requests
import json

url = "${window.location.origin}/functions/v1/receive-sms"
payload = {
    "user_id": "${userId}",
    "from": "Vodafone",
    "message": "تم استلام 500 جنيه من 01012345678. الرصيد الحالي: 2500 جنيه. رقم الموقف: 1234567890",
    "timestamp": "2025-12-01T10:30:00Z"
}

response = requests.post(url, json=payload)
print(response.json())`;

  const phpExample = `<?php
$url = "${window.location.origin}/functions/v1/receive-sms";
$data = array(
    "user_id" => "${userId}",
    "from" => "Vodafone",
    "message" => "تم استلام 500 جنيه من 01012345678. الرصيد الحالي: 2500 جنيه. رقم الموقف: 1234567890",
    "timestamp" => date('c')
);

$options = array(
    'http' => array(
        'header'  => "Content-type: application/json\\r\\n",
        'method'  => 'POST',
        'content' => json_encode($data)
    )
);

$context  = stream_context_create($options);
$result = file_get_contents($url, false, $context);
echo $result;
?>`;

  const smsGatewayConfig = `{
  "webhook_url": "${window.location.origin}/functions/v1/receive-sms",
  "method": "POST",
  "headers": {
    "Content-Type": "application/json"
  },
  "body_template": {
    "user_id": "${userId}",
    "from": "{{from}}",
    "message": "{{message}}",
    "timestamp": "{{timestamp}}"
  }
}`;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-secondary">
      <AppNavigation />

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center">
            <FileCode className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold">وثائق API</h1>
            <p className="text-muted-foreground">دليل التكامل مع نظام فودافون كاش</p>
          </div>
        </div>

        <div className="grid gap-6 mb-8">
          <Card className="p-6 shadow-card">
            <h2 className="text-xl font-bold mb-4">معلومات الاتصال</h2>
            <div className="space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground mb-1">Endpoint</p>
                  <code className="text-sm font-mono text-primary" dir="ltr">
                    POST /functions/v1/receive-sms
                  </code>
                </div>
                <div className="p-4 rounded-lg bg-muted/50">
                  <p className="text-sm text-muted-foreground mb-1">User ID (API Key)</p>
                  <code className="text-sm font-mono text-primary">{userId}</code>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-card">
            <h2 className="text-xl font-bold mb-4">بنية البيانات</h2>
            <div className="space-y-4">
              <div>
                <h3 className="font-medium mb-2">Request Body</h3>
                <pre className="p-4 bg-muted rounded-lg overflow-x-auto text-sm" dir="ltr">
                  {`{
  "user_id": "string (required)",
  "from": "string (required)",
  "message": "string (required)",
  "timestamp": "string (optional, ISO 8601)"
}`}
                </pre>
              </div>
              <div>
                <h3 className="font-medium mb-2">Response (Success)</h3>
                <pre className="p-4 bg-muted rounded-lg overflow-x-auto text-sm" dir="ltr">
                  {`{
  "success": true,
  "message": "تم حفظ العملية بنجاح",
  "transaction": { ... },
  "parsed_data": {
    "type": "استلام",
    "amount": 500,
    "balance": 2500,
    "transactionNumber": "1234567890"
  }
}`}
                </pre>
              </div>
            </div>
          </Card>
        </div>

        <Card className="p-6 shadow-card">
          <h2 className="text-xl font-bold mb-6">أمثلة التكامل</h2>

          <Tabs defaultValue="curl" className="w-full">
            <TabsList className="grid w-full grid-cols-5 mb-6">
              <TabsTrigger value="curl">cURL</TabsTrigger>
              <TabsTrigger value="javascript">JavaScript</TabsTrigger>
              <TabsTrigger value="python">Python</TabsTrigger>
              <TabsTrigger value="php">PHP</TabsTrigger>
              <TabsTrigger value="gateway">SMS Gateway</TabsTrigger>
            </TabsList>

            {[
              { value: "curl", code: curlExample },
              { value: "javascript", code: javascriptExample },
              { value: "python", code: pythonExample },
              { value: "php", code: phpExample },
              { value: "gateway", code: smsGatewayConfig },
            ].map((example, index) => (
              <TabsContent key={example.value} value={example.value}>
                <div className="relative">
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute top-2 left-2 z-10"
                    onClick={() => copyCode(example.code, index)}
                  >
                    {copiedIndex === index ? (
                      <>
                        <Check className="w-4 h-4 ml-1" />
                        تم النسخ
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 ml-1" />
                        نسخ
                      </>
                    )}
                  </Button>
                  <pre
                    className="p-6 bg-muted rounded-lg overflow-x-auto text-sm"
                    dir="ltr"
                  >
                    <code>{example.code}</code>
                  </pre>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </Card>

        <Card className="p-6 shadow-card mt-6">
          <h2 className="text-xl font-bold mb-4">خطوات التكامل مع SMS Gateway</h2>
          <ol className="list-decimal list-inside space-y-3 text-muted-foreground">
            <li>قم بتثبيت تطبيق SMS Gateway على هاتف Android</li>
            <li>
              افتح إعدادات التطبيق وأضف Webhook URL:{" "}
              <code className="text-primary">{window.location.origin}/functions/v1/receive-sms</code>
            </li>
            <li>
              أضف User ID الخاص بك: <code className="text-primary">{userId}</code>
            </li>
            <li>فعّل خاصية Auto-forward للرسائل من رقم Vodafone Cash</li>
            <li>اختبر الإرسال بإرسال رسالة تجريبية</li>
          </ol>
        </Card>

        <div className="flex gap-4 mt-8">
          <Button onClick={() => navigate("/")} variant="outline">
            العودة للوحة التحكم
          </Button>
          <Button onClick={() => navigate("/settings")} className="gradient-primary">
            الإعدادات
          </Button>
        </div>
      </main>
    </div>
  );
};

export default ApiDocs;
