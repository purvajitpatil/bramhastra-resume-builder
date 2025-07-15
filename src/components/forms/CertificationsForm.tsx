import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Certification } from '@/types/resume';
import { Plus, Trash2, Award, Calendar, ExternalLink } from 'lucide-react';

interface CertificationsFormProps {
  data: Certification[];
  onChange: (data: Certification[]) => void;
}

export function CertificationsForm({ data, onChange }: CertificationsFormProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  const addCertification = () => {
    const newCertification: Certification = {
      id: Date.now().toString(),
      name: '',
      issuer: '',
      date: '',
      expiryDate: '',
      credentialId: '',
      url: '',
    };
    onChange([...data, newCertification]);
    setExpandedIndex(data.length);
  };

  const updateCertification = (index: number, field: keyof Certification, value: any) => {
    const updated = [...data];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeCertification = (index: number) => {
    const updated = data.filter((_, i) => i !== index);
    onChange(updated);
    if (expandedIndex === index) {
      setExpandedIndex(null);
    }
  };

  const isExpired = (expiryDate: string) => {
    if (!expiryDate) return false;
    return new Date(expiryDate) < new Date();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold flex items-center gap-2">
            <Award className="text-primary" size={20} />
            Certifications
          </h3>
          <p className="text-muted-foreground text-sm">
            Add your professional certifications and licenses
          </p>
        </div>
        <Button onClick={addCertification} className="gap-2">
          <Plus size={16} />
          Add Certification
        </Button>
      </div>

      {data.length === 0 ? (
        <Card className="border-dashed border-2 border-muted">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <Award className="text-muted-foreground mb-4" size={48} />
            <h3 className="text-lg font-medium mb-2">No certifications added yet</h3>
            <p className="text-muted-foreground text-center mb-4">
              Add your professional certifications to strengthen your profile
            </p>
            <Button onClick={addCertification} className="gap-2">
              <Plus size={16} />
              Add Certification
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {data.map((certification, index) => (
            <Card key={certification.id} className="border-0 shadow-md bg-gradient-to-br from-card to-resume-light/50">
              <CardHeader
                className="cursor-pointer"
                onClick={() => setExpandedIndex(expandedIndex === index ? null : index)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      {certification.name || 'New Certification'}
                      {certification.url && <ExternalLink size={16} className="text-muted-foreground" />}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-1">
                      <span>{certification.issuer || 'Issuing Organization'}</span>
                      {certification.date && (
                        <>
                          <span>•</span>
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {certification.date}
                          </span>
                        </>
                      )}
                    </CardDescription>
                    <div className="flex gap-2 mt-2">
                      {certification.expiryDate && (
                        <Badge 
                          variant={isExpired(certification.expiryDate) ? "destructive" : "secondary"}
                          className="text-xs"
                        >
                          {isExpired(certification.expiryDate) 
                            ? `Expired ${certification.expiryDate}` 
                            : `Expires ${certification.expiryDate}`
                          }
                        </Badge>
                      )}
                      {certification.credentialId && (
                        <Badge variant="outline" className="text-xs">
                          ID: {certification.credentialId}
                        </Badge>
                      )}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeCertification(index);
                    }}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 size={16} />
                  </Button>
                </div>
              </CardHeader>

              {expandedIndex === index && (
                <CardContent className="pt-0">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor={`certName-${index}`}>Certification Name *</Label>
                      <Input
                        id={`certName-${index}`}
                        value={certification.name}
                        onChange={(e) => updateCertification(index, 'name', e.target.value)}
                        placeholder="AWS Certified Solutions Architect"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`certIssuer-${index}`}>Issuing Organization *</Label>
                      <Input
                        id={`certIssuer-${index}`}
                        value={certification.issuer}
                        onChange={(e) => updateCertification(index, 'issuer', e.target.value)}
                        placeholder="Amazon Web Services"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`certDate-${index}`}>Issue Date</Label>
                      <Input
                        id={`certDate-${index}`}
                        type="month"
                        value={certification.date}
                        onChange={(e) => updateCertification(index, 'date', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`certExpiry-${index}`}>Expiry Date</Label>
                      <Input
                        id={`certExpiry-${index}`}
                        type="month"
                        value={certification.expiryDate}
                        onChange={(e) => updateCertification(index, 'expiryDate', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`certId-${index}`}>Credential ID</Label>
                      <Input
                        id={`certId-${index}`}
                        value={certification.credentialId}
                        onChange={(e) => updateCertification(index, 'credentialId', e.target.value)}
                        placeholder="ABC123DEF456"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor={`certUrl-${index}`}>Verification URL</Label>
                      <Input
                        id={`certUrl-${index}`}
                        value={certification.url}
                        onChange={(e) => updateCertification(index, 'url', e.target.value)}
                        placeholder="https://credly.com/badges/..."
                        className="mt-1"
                      />
                    </div>
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}