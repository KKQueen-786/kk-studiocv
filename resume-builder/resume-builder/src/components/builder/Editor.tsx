import { useResume } from '@/hooks/use-resume';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { Plus, Trash2, GripVertical } from 'lucide-react';
import { PhotoUpload } from './PhotoUpload';

export function Editor() {
  const { data, updateData, updatePersonalInfo } = useResume();

  const handleInfoChange = (field: keyof typeof data.personalInfo) => (e: React.ChangeEvent<HTMLInputElement>) => {
    updatePersonalInfo({ [field]: e.target.value });
  };

  const addExperience = () => {
    updateData({
      experience: [
        ...data.experience,
        { id: `exp-${Date.now()}`, title: '', company: '', location: '', startDate: '', endDate: '', current: false, description: '' }
      ]
    });
  };

  const updateExperience = (id: string, field: string, value: string | boolean) => {
    updateData({
      experience: data.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    });
  };

  const removeExperience = (id: string) => {
    updateData({
      experience: data.experience.filter(exp => exp.id !== id)
    });
  };

  const addEducation = () => {
    updateData({
      education: [
        ...data.education,
        { id: `edu-${Date.now()}`, degree: '', school: '', location: '', startDate: '', endDate: '', current: false, description: '' }
      ]
    });
  };

  const updateEducation = (id: string, field: string, value: string | boolean) => {
    updateData({
      education: data.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    });
  };

  const removeEducation = (id: string) => {
    updateData({
      education: data.education.filter(edu => edu.id !== id)
    });
  };

  return (
    <div className="w-full space-y-6 pb-20">
      <div className="space-y-1 mb-6">
        <h2 className="text-2xl font-bold tracking-tight">Resume Content</h2>
        <p className="text-sm text-muted-foreground">Fill in your details. Changes are saved automatically.</p>
      </div>

      <Accordion type="multiple" defaultValue={["personal", "summary", "experience"]} className="w-full space-y-4">
        
        {/* Personal Info */}
        <AccordionItem value="personal" className="border rounded-lg bg-white shadow-sm overflow-hidden px-4">
          <AccordionTrigger className="hover:no-underline font-semibold py-4">Personal Details</AccordionTrigger>
          <AccordionContent className="pt-2 pb-4 space-y-4">
            <PhotoUpload />
            <div className="grid grid-cols-2 gap-4 mt-4">
              <div className="space-y-2">
                <Label>First Name</Label>
                <Input value={data.personalInfo.firstName} onChange={handleInfoChange('firstName')} placeholder="e.g. Alex" />
              </div>
              <div className="space-y-2">
                <Label>Last Name</Label>
                <Input value={data.personalInfo.lastName} onChange={handleInfoChange('lastName')} placeholder="e.g. Johnson" />
              </div>
              <div className="space-y-2 col-span-2">
                <Label>Job Title</Label>
                <Input value={data.personalInfo.jobTitle} onChange={handleInfoChange('jobTitle')} placeholder="e.g. Full Stack Software Engineer" />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input value={data.personalInfo.email} onChange={handleInfoChange('email')} type="email" placeholder="e.g. alex.johnson@email.com" />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input value={data.personalInfo.phone} onChange={handleInfoChange('phone')} placeholder="e.g. +1 (415) 555-0192" />
              </div>
              <div className="space-y-2">
                <Label>Location</Label>
                <Input value={data.personalInfo.location} onChange={handleInfoChange('location')} placeholder="e.g. San Francisco, CA" />
              </div>
              <div className="space-y-2">
                <Label>Website / Link</Label>
                <Input value={data.personalInfo.website} onChange={handleInfoChange('website')} placeholder="e.g. alexjohnson.dev" />
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Professional Summary */}
        <AccordionItem value="summary" className="border rounded-lg bg-white shadow-sm overflow-hidden px-4">
          <AccordionTrigger className="hover:no-underline font-semibold py-4">Professional Summary</AccordionTrigger>
          <AccordionContent className="pt-2 pb-4">
            <div className="space-y-2">
              <Label className="sr-only">Summary</Label>
              <Textarea 
                value={data.summary} 
                onChange={(e) => updateData({ summary: e.target.value })} 
                placeholder="e.g. Passionate Full Stack Engineer with 7+ years of experience building scalable web applications. Skilled in React, Node.js, and cloud infrastructure. Led cross-functional teams to ship features used by millions."
                className="min-h-[120px] resize-none"
              />
            </div>
          </AccordionContent>
        </AccordionItem>

        {/* Experience */}
        <AccordionItem value="experience" className="border rounded-lg bg-white shadow-sm overflow-hidden px-4">
          <AccordionTrigger className="hover:no-underline font-semibold py-4">Work Experience</AccordionTrigger>
          <AccordionContent className="pt-2 pb-4 space-y-6">
            {data.experience.map((exp, index) => (
              <div key={exp.id} className="relative border rounded-md p-4 bg-slate-50/50 group">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute right-2 top-2 h-8 w-8 text-slate-400 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeExperience(exp.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <Label>Job Title</Label>
                    <Input value={exp.title} onChange={(e) => updateExperience(exp.id, 'title', e.target.value)} placeholder="e.g. Senior Software Engineer" />
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <Label>Company</Label>
                    <Input value={exp.company} onChange={(e) => updateExperience(exp.id, 'company', e.target.value)} placeholder="e.g. Stripe" />
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <Label>Start Date</Label>
                    <Input value={exp.startDate} onChange={(e) => updateExperience(exp.id, 'startDate', e.target.value)} placeholder="e.g. 06/2021" />
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <Label>End Date</Label>
                    <div className="flex items-center gap-2">
                      <Input value={exp.endDate} onChange={(e) => updateExperience(exp.id, 'endDate', e.target.value)} placeholder="e.g. 05/2024" disabled={exp.current} />
                      <label className="flex items-center gap-1.5 text-xs whitespace-nowrap cursor-pointer">
                        <input type="checkbox" checked={exp.current} onChange={(e) => updateExperience(exp.id, 'current', e.target.checked)} className="rounded border-slate-300" />
                        Current
                      </label>
                    </div>
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Location</Label>
                    <Input value={exp.location} onChange={(e) => updateExperience(exp.id, 'location', e.target.value)} placeholder="e.g. San Francisco, CA" />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Description</Label>
                    <Textarea 
                      value={exp.description} 
                      onChange={(e) => updateExperience(exp.id, 'description', e.target.value)} 
                      placeholder={"e.g. • Built billing infrastructure serving 2M+ merchants worldwide.\n• Led a team of 5 engineers to redesign the dashboard, reducing drop-off by 30%.\n• Architected a real-time event pipeline processing 50K+ transactions/sec."}
                      className="min-h-[100px] resize-none font-mono text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full border-dashed" onClick={addExperience}>
              <Plus className="w-4 h-4 mr-2" /> Add Experience
            </Button>
          </AccordionContent>
        </AccordionItem>

        {/* Education */}
        <AccordionItem value="education" className="border rounded-lg bg-white shadow-sm overflow-hidden px-4">
          <AccordionTrigger className="hover:no-underline font-semibold py-4">Education</AccordionTrigger>
          <AccordionContent className="pt-2 pb-4 space-y-6">
            {data.education.map((edu, index) => (
              <div key={edu.id} className="relative border rounded-md p-4 bg-slate-50/50 group">
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className="absolute right-2 top-2 h-8 w-8 text-slate-400 hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  onClick={() => removeEducation(edu.id)}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
                <div className="grid grid-cols-2 gap-4 mt-2">
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <Label>Degree / Program</Label>
                    <Input value={edu.degree} onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)} placeholder="e.g. B.Sc. Computer Science" />
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <Label>School</Label>
                    <Input value={edu.school} onChange={(e) => updateEducation(edu.id, 'school', e.target.value)} placeholder="e.g. MIT" />
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <Label>Start Date</Label>
                    <Input value={edu.startDate} onChange={(e) => updateEducation(edu.id, 'startDate', e.target.value)} placeholder="e.g. 09/2012" />
                  </div>
                  <div className="space-y-2 col-span-2 md:col-span-1">
                    <Label>End Date</Label>
                    <Input value={edu.endDate} onChange={(e) => updateEducation(edu.id, 'endDate', e.target.value)} placeholder="e.g. 06/2016" />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Location</Label>
                    <Input value={edu.location} onChange={(e) => updateEducation(edu.id, 'location', e.target.value)} placeholder="e.g. Cambridge, MA" />
                  </div>
                  <div className="space-y-2 col-span-2">
                    <Label>Additional Details (Optional)</Label>
                    <Textarea 
                      value={edu.description} 
                      onChange={(e) => updateEducation(edu.id, 'description', e.target.value)} 
                      placeholder="e.g. Graduated with Honors. Dean's List 2014–2016. Specialization in Distributed Systems."
                      className="min-h-[80px] resize-none text-sm"
                    />
                  </div>
                </div>
              </div>
            ))}
            <Button variant="outline" className="w-full border-dashed" onClick={addEducation}>
              <Plus className="w-4 h-4 mr-2" /> Add Education
            </Button>
          </AccordionContent>
        </AccordionItem>

        {/* Skills */}
        <AccordionItem value="skills" className="border rounded-lg bg-white shadow-sm overflow-hidden px-4">
          <AccordionTrigger className="hover:no-underline font-semibold py-4">Skills</AccordionTrigger>
          <AccordionContent className="pt-2 pb-4">
            <div className="space-y-2">
              <Label>Comma-separated list of skills</Label>
              <Textarea 
                value={data.skills} 
                onChange={(e) => updateData({ skills: e.target.value })} 
                placeholder="e.g. Python, React, TypeScript, Node.js, PostgreSQL, AWS, Docker, GraphQL, Git, CI/CD, Agile"
                className="min-h-[100px] resize-none"
              />
            </div>
          </AccordionContent>
        </AccordionItem>
        
      </Accordion>
    </div>
  );
}
