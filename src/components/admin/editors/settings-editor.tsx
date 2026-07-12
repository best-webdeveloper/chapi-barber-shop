'use client'

import { useState, useEffect } from 'react'
import { Save, Loader2, RotateCcw } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { toast } from 'sonner'
import { updateSettings } from '@/lib/admin-api'

interface SettingsEditorProps {
  settings: Record<string, string>
  onChange: () => void
}

// Group settings into logical sections for better UX
const settingGroups: { title: string; keys: { key: string; label: string; type?: 'text' | 'textarea' }[] }[] = [
  {
    title: 'Brand',
    keys: [
      { key: 'siteName', label: 'Site Name' },
      { key: 'tagline', label: 'Tagline' },
      { key: 'mainLogo', label: 'Main Logo URL' },
      { key: 'secondLogo', label: 'Second Logo URL' },
      { key: 'footerText', label: 'Footer Text', type: 'textarea' },
    ],
  },
  {
    title: 'Shop Social Links (separate from owner accounts)',
    keys: [
      { key: 'shopTiktok', label: 'Shop TikTok URL' },
      { key: 'shopInstagram', label: 'Shop Instagram URL' },
      { key: 'shopYoutube', label: 'Shop YouTube URL' },
    ],
  },
  {
    title: 'Hero Section',
    keys: [
      { key: 'heroBadge', label: 'Hero Badge' },
      { key: 'heroTitle', label: 'Hero Title' },
      { key: 'heroSubtitle', label: 'Hero Subtitle' },
      { key: 'heroDescription', label: 'Hero Description', type: 'textarea' },
    ],
  },
  {
    title: 'About Section',
    keys: [
      { key: 'aboutTitle', label: 'About Title' },
      { key: 'aboutSubtitle', label: 'About Subtitle' },
    ],
  },
  {
    title: 'Section Titles',
    keys: [
      { key: 'galleryTitle', label: 'Gallery Title' },
      { key: 'gallerySubtitle', label: 'Gallery Subtitle' },
      { key: 'celebritiesTitle', label: 'Celebrities Title' },
      { key: 'celebritiesSubtitle', label: 'Celebrities Subtitle' },
      { key: 'videosTitle', label: 'Videos Title' },
      { key: 'videosSubtitle', label: 'Videos Subtitle' },
      { key: 'servicesTitle', label: 'Services Title' },
      { key: 'servicesSubtitle', label: 'Services Subtitle' },
      { key: 'amenitiesTitle', label: 'Amenities Title' },
      { key: 'amenitiesSubtitle', label: 'Amenities Subtitle' },
      { key: 'contactTitle', label: 'Contact Title' },
      { key: 'contactSubtitle', label: 'Contact Subtitle' },
      { key: 'ctaTitle', label: 'CTA Title' },
      { key: 'ctaSubtitle', label: 'CTA Subtitle', type: 'textarea' },
      { key: 'faqTitle', label: 'FAQ Title' },
      { key: 'faqSubtitle', label: 'FAQ Subtitle' },
      { key: 'teamTitle', label: 'Team Title' },
      { key: 'teamSubtitle', label: 'Team Subtitle' },
      { key: 'offersTitle', label: 'Offers Title' },
      { key: 'offersSubtitle', label: 'Offers Subtitle' },
      { key: 'beforeAfterTitle', label: 'Before & After Title' },
      { key: 'beforeAfterSubtitle', label: 'Before & After Subtitle' },
      { key: 'testimonialsTitle', label: 'Testimonials Title' },
      { key: 'testimonialsSubtitle', label: 'Testimonials Subtitle' },
      { key: 'achievementsTitle', label: 'Achievements Title' },
      { key: 'achievementsSubtitle', label: 'Achievements Subtitle' },
    ],
  },
  {
    title: 'Brand Subtitle (navbar/footer)',
    keys: [
      { key: 'siteSubtitle', label: 'Brand Subtitle (e.g. "Barber Shop")' },
    ],
  },
  {
    title: 'Process / How It Works Section',
    keys: [
      { key: 'processTitle', label: 'Process Title' },
      { key: 'processSubtitle', label: 'Process Subtitle' },
      { key: 'processStep1Title', label: 'Step 1 Title' },
      { key: 'processStep1Desc', label: 'Step 1 Description', type: 'textarea' },
      { key: 'processStep2Title', label: 'Step 2 Title' },
      { key: 'processStep2Desc', label: 'Step 2 Description', type: 'textarea' },
      { key: 'processStep3Title', label: 'Step 3 Title' },
      { key: 'processStep3Desc', label: 'Step 3 Description', type: 'textarea' },
      { key: 'processStep4Title', label: 'Step 4 Title' },
      { key: 'processStep4Desc', label: 'Step 4 Description', type: 'textarea' },
    ],
  },
  {
    title: 'Marquee Strip (comma-separated items)',
    keys: [
      { key: 'marqueeItems', label: 'Marquee Items (separate with commas)', type: 'textarea' },
    ],
  },
  {
    title: 'PWA Install Section',
    keys: [
      { key: 'pwaTagline', label: 'PWA Tagline' },
      { key: 'pwaFeature1', label: 'Feature Pill 1' },
      { key: 'pwaFeature2', label: 'Feature Pill 2' },
      { key: 'pwaFeature3', label: 'Feature Pill 3' },
      { key: 'pwaInstallBtn', label: 'Install Button Text' },
      { key: 'pwaInstalledText', label: 'Installed State Text' },
      { key: 'pwaInstallingText', label: 'Installing State Text' },
      { key: 'pwaIosInstructions', label: 'iOS Instructions' },
      { key: 'pwaAndroidInstructions', label: 'Android Instructions' },
    ],
  },
  {
    title: 'Logo Showcase Section',
    keys: [
      { key: 'logoDownloadText', label: 'Download Button Text' },
      { key: 'logoCaption', label: 'Caption Under Button' },
    ],
  },
  {
    title: 'Buttons & CTA Texts',
    keys: [
      { key: 'offersCtaText', label: 'Offers CTA Text' },
      { key: 'ctaButtonText', label: 'Main CTA Button Text' },
      { key: 'videosFollowText', label: 'Videos Follow CTA Text' },
      { key: 'teamFollowLabel', label: 'Team Follow Button Text' },
    ],
  },
  {
    title: 'Contact Section Labels',
    keys: [
      { key: 'contactCallToBook', label: 'Call to Book Label' },
      { key: 'contactCallToBookDesc', label: 'Call to Book Description' },
      { key: 'contactOpeningHours', label: 'Opening Hours Title' },
      { key: 'contactOpeningHoursDesc', label: 'Opening Hours Description' },
      { key: 'contactTodayLabel', label: 'Today Badge Label' },
      { key: 'contactClosedLabel', label: 'Closed Label' },
      { key: 'contactTipLabel', label: 'Tip Label' },
      { key: 'contactTipText', label: 'Tip Text' },
    ],
  },
  {
    title: 'Footer Labels',
    keys: [
      { key: 'footerExploreLabel', label: 'Explore Column Heading' },
      { key: 'footerGetInTouchLabel', label: 'Get in Touch Column Heading' },
    ],
  },
  {
    title: 'Contact & Pricing',
    keys: [
      { key: 'phone', label: 'Phone Number' },
      { key: 'address', label: 'Full Address', type: 'textarea' },
      { key: 'addressShort', label: 'Short Address' },
      { key: 'priceRange', label: 'Price Range' },
    ],
  },
  {
    title: 'Statistics',
    keys: [
      { key: 'statsClients', label: 'Clients Stat' },
      { key: 'statsClientsLabel', label: 'Clients Label' },
      { key: 'statsYears', label: 'Years Stat' },
      { key: 'statsYearsLabel', label: 'Years Label' },
      { key: 'statsCelebs', label: 'Celebrities Stat' },
      { key: 'statsCelebsLabel', label: 'Celebrities Label' },
      { key: 'statsRating', label: 'Rating Stat' },
      { key: 'statsRatingLabel', label: 'Rating Label' },
    ],
  },
  {
    title: 'Security',
    keys: [{ key: 'adminPassword', label: 'Admin Password' }],
  },
  {
    title: 'Telegram Notifications',
    keys: [
      { key: 'telegramBotToken', label: 'Bot Token (from @BotFather)' },
      { key: 'telegramChatId', label: 'Chat ID (your user/channel ID)' },
    ],
  },
]

export function SettingsEditor({ settings, onChange }: SettingsEditorProps) {
  const [draft, setDraft] = useState<Record<string, string>>(settings)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    setDraft(settings)
  }, [settings])

  const hasChanges = JSON.stringify(draft) !== JSON.stringify(settings)

  const handleSave = async () => {
    setSaving(true)
    try {
      // Only send changed keys
      const changes: Record<string, string> = {}
      for (const key of Object.keys(draft)) {
        if (draft[key] !== settings[key]) {
          changes[key] = draft[key]
        }
      }
      if (Object.keys(changes).length === 0) {
        toast.info('No changes to save')
        return
      }
      await updateSettings(changes)
      toast.success('Settings saved!')
      onChange()
    } catch (e) {
      toast.error(e instanceof Error ? e.message : 'Save failed')
    } finally {
      setSaving(false)
    }
  }

  const handleReset = () => {
    setDraft(settings)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between sticky top-0 z-10 bg-charcoal-deep/80 backdrop-blur-md py-3 -mx-1 px-1">
        <p className="text-sm text-stone-400">
          {hasChanges ? (
            <span className="text-bronze">● Unsaved changes</span>
          ) : (
            'All changes saved'
          )}
        </p>
        <div className="flex gap-2">
          {hasChanges && (
            <Button
              onClick={handleReset}
              size="sm"
              variant="ghost"
              className="text-stone-400 hover:text-stone-200"
            >
              <RotateCcw className="h-4 w-4 mr-1" />
              Reset
            </Button>
          )}
          <Button
            onClick={handleSave}
            disabled={saving || !hasChanges}
            size="sm"
            className="bg-bronze hover:bg-bronze-dark text-charcoal-deep"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 mr-1 animate-spin" />
            ) : (
              <Save className="h-4 w-4 mr-1" />
            )}
            Save Changes
          </Button>
        </div>
      </div>

      {settingGroups.map((group) => (
        <div
          key={group.title}
          className="rounded-2xl bg-white/5 border border-white/10 p-5"
        >
          <h3 className="font-display font-bold text-stone-100 text-sm tracking-wider uppercase mb-4">
            {group.title}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {group.keys.map((field) => (
              <div
                key={field.key}
                className={field.type === 'textarea' ? 'sm:col-span-2 space-y-1.5' : 'space-y-1.5'}
              >
                <Label className="text-xs text-stone-400 tracking-wide">
                  {field.label}
                </Label>
                {field.type === 'textarea' ? (
                  <Textarea
                    value={draft[field.key] ?? ''}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, [field.key]: e.target.value }))
                    }
                    rows={2}
                    className="bg-white/5 border-white/15 text-stone-100 text-sm resize-none"
                  />
                ) : (
                  <Input
                    value={draft[field.key] ?? ''}
                    onChange={(e) =>
                      setDraft((d) => ({ ...d, [field.key]: e.target.value }))
                    }
                    className="bg-white/5 border-white/15 text-stone-100 text-sm"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
