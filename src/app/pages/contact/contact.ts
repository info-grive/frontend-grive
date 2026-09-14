import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { ContactService } from '../../services/contact';

interface ContactFormData {
  lastName: string;
  firstName: string;
  email: string;
  phone: string;
  societe: string;
  localisation: string;
  subject: string;
  message: string;
}

interface RecruitmentFormData {
  lastName: string;
  firstName: string;
  email: string;
  domaine: string;
  message: string;
}

const MAX_TOTAL_SIZE_BYTES = 5 * 1024 * 1024;
const CONTACT_ALLOWED_TYPES = ['.pdf', '.doc', '.docx', '.xls', '.xlsx', '.jpg', '.jpeg', '.png'];
const RECRUITMENT_ALLOWED_TYPES = ['.pdf', '.doc', '.docx'];

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './contact.html',
  styleUrls: ['./contact.css']
})
export class Contact {
  activeForm: 'contact' | 'recrutement' | null = null;

  formData: ContactFormData = {
    lastName: '', firstName: '', email: '', phone: '',
    societe: '', localisation: '', subject: '', message: ''
  };
  contactFiles: File[] = []; // ← nouveau : on garde les fichiers validés
  contactFileError: string = '';

  isSubmitting: boolean = false;
  submitMessage: string = '';
  submitSuccess: boolean = false;

  recruitmentData: RecruitmentFormData = {
    lastName: '', firstName: '', email: '', domaine: '', message: ''
  };
  cvFile: File | null = null;
  coverLetterFile: File | null = null;
  recruitmentFileError: string = '';
  recruitmentConsent: boolean = false;

  isSubmittingRecruitment: boolean = false;
  recruitmentSubmitMessage: string = '';
  recruitmentSubmitSuccess: boolean = false;

  constructor(private contactService: ContactService) {}

  showForm(form: 'contact' | 'recrutement'): void {
    this.activeForm = form;
  }

  onContactFilesSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (!input.files) return;

    const files = Array.from(input.files);
    this.contactFileError = '';

    if (files.length > 2) {
      this.contactFileError = 'Vous pouvez joindre 2 fichiers maximum.';
      input.value = '';
      this.contactFiles = [];
      return;
    }

    const invalidFile = files.find(f => !CONTACT_ALLOWED_TYPES.some(ext => f.name.toLowerCase().endsWith(ext)));
    if (invalidFile) {
      this.contactFileError = `Type de fichier non autorisé : ${invalidFile.name}`;
      input.value = '';
      this.contactFiles = [];
      return;
    }

    const totalSize = files.reduce((sum, f) => sum + f.size, 0);
    if (totalSize > MAX_TOTAL_SIZE_BYTES) {
      this.contactFileError = 'La taille totale des fichiers ne doit pas dépasser 5 Mo.';
      input.value = '';
      this.contactFiles = [];
      return;
    }

    this.contactFiles = files; // ← on garde les fichiers validés pour l'envoi
  }

  onCvSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.recruitmentFileError = '';

    if (file && !RECRUITMENT_ALLOWED_TYPES.some(ext => file.name.toLowerCase().endsWith(ext))) {
      this.recruitmentFileError = `Type de fichier non autorisé pour le CV : ${file.name}`;
      input.value = '';
      this.cvFile = null;
      return;
    }

    this.cvFile = file;
    this.checkRecruitmentTotalSize();
  }

  onCoverLetterSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] || null;
    this.recruitmentFileError = '';

    if (file && !RECRUITMENT_ALLOWED_TYPES.some(ext => file.name.toLowerCase().endsWith(ext))) {
      this.recruitmentFileError = `Type de fichier non autorisé : ${file.name}`;
      input.value = '';
      this.coverLetterFile = null;
      return;
    }

    this.coverLetterFile = file;
    this.checkRecruitmentTotalSize();
  }

  private checkRecruitmentTotalSize(): void {
    const total = (this.cvFile?.size || 0) + (this.coverLetterFile?.size || 0);
    if (total > MAX_TOTAL_SIZE_BYTES) {
      this.recruitmentFileError = 'La taille totale des fichiers ne doit pas dépasser 5 Mo.';
    }
  }

  onSubmit(formEl: HTMLFormElement): void {
    if (this.isSubmitting || this.contactFileError) return;

    this.isSubmitting = true;
    this.submitMessage = '';

    const payload = new FormData();
    payload.append('nom', `${this.formData.firstName} ${this.formData.lastName}`.trim());
    payload.append('email', this.formData.email);
    payload.append('phone', this.formData.phone);
    payload.append('societe', this.formData.societe);
    payload.append('localisation', this.formData.localisation);
    payload.append('sujet', this.formData.subject);
    payload.append('message', this.formData.message);
    this.contactFiles.forEach(file => payload.append('pieces_jointes', file));

    this.contactService.envoyerFormulaire(payload).subscribe({
      next: () => {
        this.submitSuccess = true;
        this.submitMessage = 'Votre message a été envoyé avec succès ! Nous vous répondrons dans les plus brefs délais.';
        this.isSubmitting = false;
        setTimeout(() => this.resetForm(formEl), 3000);
      },
      error: (err) => {
        console.error('Erreur envoi formulaire:', err);
        this.submitSuccess = false;
        this.submitMessage = 'Une erreur est survenue lors de l\'envoi. Merci de réessayer.';
        this.isSubmitting = false;
      }
    });
  }

  resetForm(formEl: HTMLFormElement): void {
    this.formData = {
      lastName: '', firstName: '', email: '', phone: '',
      societe: '', localisation: '', subject: '', message: ''
    };
    this.contactFiles = [];
    this.contactFileError = '';
    this.submitMessage = '';
    this.submitSuccess = false;
    formEl.reset();
  }

  onSubmitRecruitment(formEl: HTMLFormElement): void {
    if (this.isSubmittingRecruitment || this.recruitmentFileError) return;
    if (!this.cvFile) {
      this.recruitmentFileError = 'Le CV est obligatoire.';
      return;
    }

    this.isSubmittingRecruitment = true;
    this.recruitmentSubmitMessage = '';

    const payload = new FormData();
    payload.append('nom', `${this.recruitmentData.firstName} ${this.recruitmentData.lastName}`.trim());
    payload.append('email', this.recruitmentData.email);
    payload.append('domaine', this.recruitmentData.domaine);
    payload.append('message', this.recruitmentData.message);
    payload.append('cv', this.cvFile);
    if (this.coverLetterFile) {
      payload.append('coverLetter', this.coverLetterFile);
    }

    this.contactService.envoyerCandidature(payload).subscribe({
      next: () => {
        this.recruitmentSubmitSuccess = true;
        this.recruitmentSubmitMessage = 'Votre candidature a été envoyée avec succès ! Nous reviendrons vers vous rapidement.';
        this.isSubmittingRecruitment = false;
        setTimeout(() => this.resetRecruitmentForm(formEl), 3000);
      },
      error: (err) => {
        console.error('Erreur envoi candidature:', err);
        this.recruitmentSubmitSuccess = false;
        this.recruitmentSubmitMessage = 'Une erreur est survenue lors de l\'envoi. Merci de réessayer.';
        this.isSubmittingRecruitment = false;
      }
    });
  }

  resetRecruitmentForm(formEl: HTMLFormElement): void {
    this.recruitmentData = { lastName: '', firstName: '', email: '', domaine: '', message: '' };
    this.cvFile = null;
    this.coverLetterFile = null;
    this.recruitmentConsent = false;
    this.recruitmentFileError = '';
    this.recruitmentSubmitMessage = '';
    this.recruitmentSubmitSuccess = false;
    formEl.reset();
  }
}