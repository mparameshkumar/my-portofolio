import { useState } from 'react';
import { AnimatedSection } from '@/components/AnimatedSection';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/hooks/use-toast';
import { Mail, Send, Loader2, CheckCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';

interface FormData {
  name: string;
  subject: string;
  contact: string;
  message?: string;
}

export function Contact() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [recruiterForm, setRecruiterForm] = useState<FormData>({
    name: '',
    subject: '',
    contact: '',
  });
  const [projectForm, setProjectForm] = useState<FormData>({
    name: '',
    subject: '',
    contact: '',
    message: '',
  });

  const handleSubmit = async (type: 'recruiter' | 'project', data: FormData) => {
    setIsLoading(true);
    
    try {
      const templateParams = {
        to_name: 'Paramesh Kumar',
        from_name: data.name,
        from_email: data.contact,
        subject: data.subject || 'Website Enquiry',
        message: type === 'project' ? data.message : 'New enquiry from contact form',
        type: type === 'recruiter' ? 'Recruiter Enquiry' : 'Project Enquiry'
      };

      // Hardcoded EmailJS credentials for testing
      const serviceId = 'service_j9x8hvt';
      const templateId = 'template_4sh6vdn'; // Replace with your actual template ID
      const publicKey = 'nqPtzx2xUOEVe5Y8J'; // Replace with your actual public key

      console.log('Sending email with params:', {
        serviceId,
        templateId,
        publicKey,
        templateParams
      });

      const response = await emailjs.send(serviceId, templateId, templateParams, publicKey);
      console.log('Email sent successfully:', response);
      
      setIsSuccess(true);
      
      toast({
        title: "Message sent successfully!",
        description: "Thank you for reaching out. I'll get back to you soon.",
      });

      // Reset form
      if (type === 'recruiter') {
        setRecruiterForm({ name: '', subject: '', contact: '' });
      } else {
        setProjectForm({ name: '', subject: '', contact: '', message: '' });
      }
    } catch (error) {
      console.error('Error sending email:', error);
      toast({
        title: "Error",
        description: "Failed to send message. Please try again later.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
      setTimeout(() => setIsSuccess(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <div className="section-container">
        <AnimatedSection>
          <h2 className="heading-lg text-center mb-4">Get in Touch</h2>
          <p className="text-muted-foreground text-center mb-16 max-w-md mx-auto">
            Let's discuss your next AI project
          </p>
        </AnimatedSection>

        <AnimatedSection delay={150} className="max-w-xl mx-auto">
          <div className="card-premium">
            <Tabs defaultValue="recruiter" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-8">
                <TabsTrigger value="recruiter" className="text-sm">
                  Recruiter
                </TabsTrigger>
                <TabsTrigger value="project" className="text-sm">
                  Project Enquiry
                </TabsTrigger>
              </TabsList>

              <TabsContent value="recruiter" className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="r-name">Name</Label>
                  <Input
                    id="r-name"
                    placeholder="Your name"
                    value={recruiterForm.name}
                    onChange={(e) => setRecruiterForm({ ...recruiterForm, name: e.target.value })}
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="r-subject">Subject</Label>
                  <Input
                    id="r-subject"
                    placeholder="Job opportunity, Interview request..."
                    value={recruiterForm.subject}
                    onChange={(e) => setRecruiterForm({ ...recruiterForm, subject: e.target.value })}
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="r-contact">Email or Phone</Label>
                  <Input
                    id="r-contact"
                    placeholder="your@email.com or +91..."
                    value={recruiterForm.contact}
                    onChange={(e) => setRecruiterForm({ ...recruiterForm, contact: e.target.value })}
                    className="h-12"
                  />
                </div>
                <Button
                  className="w-full h-12"
                  onClick={() => handleSubmit('recruiter', recruiterForm)}
                  disabled={isLoading || !recruiterForm.name || !recruiterForm.subject || !recruiterForm.contact}
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : isSuccess ? (
                    <CheckCircle className="w-4 h-4 mr-2" />
                  ) : (
                    <Send className="w-4 h-4 mr-2" />
                  )}
                  {isSuccess ? 'Sent!' : 'Send Message'}
                </Button>
              </TabsContent>

              <TabsContent value="project" className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="p-name">Name</Label>
                  <Input
                    id="p-name"
                    placeholder="Your name"
                    value={projectForm.name}
                    onChange={(e) => setProjectForm({ ...projectForm, name: e.target.value })}
                    className="h-12"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p-problem">Problem Statement</Label>
                  <Textarea
                    id="p-problem"
                    placeholder="Describe your project or problem..."
                    value={projectForm.subject}
                    onChange={(e) => setProjectForm({ ...projectForm, subject: e.target.value })}
                    className="min-h-[100px] resize-none"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="p-contact">Email or Phone</Label>
                  <Input
                    id="p-contact"
                    placeholder="your@email.com or +91..."
                    value={projectForm.contact}
                    onChange={(e) => setProjectForm({ ...projectForm, contact: e.target.value })}
                    className="h-12"
                  />
                </div>
                <Button
                  className="w-full h-12"
                  onClick={() => handleSubmit('project', projectForm)}
                  disabled={isLoading || !projectForm.name || !projectForm.subject || !projectForm.contact}
                >
                  {isLoading ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : isSuccess ? (
                    <CheckCircle className="w-4 h-4 mr-2" />
                  ) : (
                    <Send className="w-4 h-4 mr-2" />
                  )}
                  {isSuccess ? 'Sent!' : 'Send Enquiry'}
                </Button>
              </TabsContent>
            </Tabs>

            <div className="mt-8 pt-6 border-t border-border text-center">
              <p className="text-sm text-muted-foreground mb-2">Or reach out directly</p>
              <a 
                href="mailto:parameshkumar.matam@gmail.com"
                className="inline-flex items-center gap-2 text-primary hover:underline"
              >
                <Mail className="w-4 h-4" />
                parameshkumar.matam@gmail.com
              </a>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
