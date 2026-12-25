'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import {
  Bath,
  Brush,
  Candy,
  Croissant,
  CupSoda,
  Dog,
  Grape,
  Milk,
  Sparkles,
  Trash2,
  Utensils,
} from 'lucide-react'
import { ChoiceGrid } from '@/components/portfolio/choice-grid'
import { HelpListSignup } from '@/components/portfolio/help-list-signup'
import { ContentPanel } from '@/components/portfolio/page-shell'
import { ExpandableSection } from '@/components/portfolio/expandable-section'
import { OptionChips } from '@/components/portfolio/multi-chip'
import { SuggestedLinks } from '@/components/portfolio/suggested-links'
import { giftCategories } from '@/data/gifts-quiz'
import {
  gaiwanLinks,
  laborOfferId,
  extraWishlistLinks,
  laborTasks,
  littleThings,
  nqaHelpLanes,
  nqaOfferId,
  nqaProductTestingId,
  nqaSite,
  nqaTestProducts,
  practicalLinks,
  teaLinks,
  teaPetLinks,
  tradingOfferOptions,
  travelSetLinks,
  trayLinks,
  wishlistOfferId,
} from '@/data/trading'
import { TradingChoice, TradingIntent } from '@/models/trading'
import { submitTradingForm } from '@/utils/submit-trading-form'
import { toggleListValue } from '@/utils/toggle-list-value'

const iconFor = ({ icon }: { icon: TradingChoice['icon'] }) => {
  const className = 'h-8 w-8 text-neon-cyan'
  if (icon === 'broom') {
    return <Brush className={className} />
  }
  if (icon === 'dishes') {
    return <Utensils className={className} />
  }
  if (icon === 'dog') {
    return <Dog className={className} />
  }
  if (icon === 'tidy') {
    return <Sparkles className={className} />
  }
  if (icon === 'bath') {
    return <Bath className={className} />
  }
  if (icon === 'trash') {
    return <Trash2 className={className} />
  }
  if (icon === 'cheese') {
    return <Milk className={className} />
  }
  if (icon === 'jam') {
    return <Grape className={className} />
  }
  if (icon === 'bread') {
    return <Croissant className={className} />
  }
  if (icon === 'candy') {
    return <Candy className={className} />
  }
  return <CupSoda className={className} />
}

export const TradingPage = () => {
  const formRef = useRef<HTMLElement>(null)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [giftInterests, setGiftInterests] = useState<string[]>([])
  const [offerIds, setOfferIds] = useState<string[]>([])
  const [laborTaskIds, setLaborTaskIds] = useState<string[]>([])
  const [wishlistItemIds, setWishlistItemIds] = useState<string[]>([])
  const [nqaHelpIds, setNqaHelpIds] = useState<string[]>([])
  const [nqaTestIds, setNqaTestIds] = useState<string[]>([])
  const [intent, setIntent] = useState<TradingIntent | ''>('')
  const [joinHelpList, setJoinHelpList] = useState(false)
  const [notes, setNotes] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const toggleWishlistItem = ({ id }: { id: string }) => {
    setWishlistItemIds((current) => {
      return toggleListValue({ values: current, value: id })
    })
    setOfferIds((current) => {
      return current.includes(wishlistOfferId) ? current : [...current, wishlistOfferId]
    })
    scrollToForm()
  }

  const toggleLaborOffer = ({ id }: { id: string }) => {
    setLaborTaskIds((current) => {
      const next = toggleListValue({ values: current, value: id })
      setOfferIds((offers) => {
        if (next.length === 0) {
          return offers.filter((offerId) => {
            return offerId !== laborOfferId
          })
        }
        return offers.includes(laborOfferId) ? offers : [...offers, laborOfferId]
      })
      return next
    })
    scrollToForm()
  }

  const selectNqaOffer = () => {
    setOfferIds((current) => {
      return current.includes(nqaOfferId) ? current : [...current, nqaOfferId]
    })
  }

  const toggleNqaTest = ({ id }: { id: string }) => {
    setNqaTestIds((current) => {
      const next = toggleListValue({ values: current, value: id })
      setNqaHelpIds((helps) => {
        if (next.length === 0) {
          return helps.filter((helpId) => {
            return helpId !== nqaProductTestingId
          })
        }
        return helps.includes(nqaProductTestingId) ? helps : [...helps, nqaProductTestingId]
      })
      return next
    })
    selectNqaOffer()
    scrollToForm()
  }

  const offerToTestAProduct = () => {
    setNqaHelpIds((current) => {
      return current.includes(nqaProductTestingId) ? current : [...current, nqaProductTestingId]
    })
    selectNqaOffer()
    scrollToForm()
  }

  const wishlistItemLabel = ({ id }: { id: string }) => {
    const little = littleThings.find((item) => item.id === id)
    if (little) {
      return little.label
    }
    const link = [
      ...practicalLinks,
      ...extraWishlistLinks,
      ...teaLinks,
      ...gaiwanLinks,
      ...trayLinks,
      ...teaPetLinks,
      ...travelSetLinks,
    ].find(
      (item) => {
        return item.url === id
      }
    )
    if (link) {
      return link.label
    }
    if (id === 'fairness-cup') {
      return 'Fairness cup'
    }
    if (id === 'tea-cups') {
      return 'Gong Fu tea cups'
    }
    return id
  }

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim()) {
      setStatus('error')
      setErrorMessage('Please add your name and email.')
      return
    }
    if (!intent) {
      setStatus('error')
      setErrorMessage('Please choose whether this is a gift, trade, or offer of help.')
      return
    }

    setStatus('sending')
    setErrorMessage('')

    const offerLabels = offerIds.map((id) => {
      return tradingOfferOptions.find((option) => option.id === id)?.label ?? id
    })
    const giftLabels = giftInterests.map((id) => {
      return giftCategories.find((category) => category.id === id)?.label ?? id
    })

    try {
      await submitTradingForm({
        submission: {
          subject: `Trading with Quinn from ${name.trim()}`,
          submittedAt: new Date().toISOString(),
          summary: {
            Name: name.trim(),
            Email: email.trim(),
            'Interested in from Quinn': giftLabels.join(', '),
            'Can offer': offerLabels.join(', '),
            'Labor picks': laborTaskIds
              .map((id) => {
                return laborTasks.find((task) => task.id === id)?.label ?? id
              })
              .join(', '),
            'Wishlist picks': wishlistItemIds
              .map((id) => {
                return wishlistItemLabel({ id })
              })
              .join(', '),
            'NQA help picks': nqaHelpIds
              .map((id) => {
                return nqaHelpLanes.find((lane) => lane.id === id)?.label ?? id
              })
              .join(', '),
            'NQA test picks': nqaTestIds
              .map((id) => {
                return nqaTestProducts.find((product) => product.id === id)?.name ?? id
              })
              .join(', '),
            Intent: intent,
            'Join help list': joinHelpList ? 'Yes' : 'No',
            Notes: notes.trim(),
          },
          raw: JSON.stringify({
            name,
            email,
            giftInterests,
            offerIds,
            laborTaskIds,
            wishlistItemIds,
            nqaHelpIds,
            nqaTestIds,
            intent,
            joinHelpList,
            notes,
          }),
        },
      })
      setStatus('sent')
    } catch (error) {
      console.error(error)
      setStatus('error')
      const detail = error instanceof Error && error.message ? ` ${error.message}` : ''
      setErrorMessage(
        `Something went wrong sending this.${detail} You can email quinndelafleur@gmail.com.`,
      )
    }
  }

  if (status === 'sent') {
    return (
      <ContentPanel className="text-center">
        <h2 className="mb-3 text-3xl font-bold text-neon-green">Thanks for reaching out!</h2>
        <p className="text-lg text-white/80">
          I&apos;ll get back to you when I&apos;ve got the spoons to figure out what we can make
          happen.
        </p>
      </ContentPanel>
    )
  }

  return (
    <div className="space-y-10">
      <section className="trading-hero">
        <div className="trading-portrait-wrap">
          <Image
            src="/gallery/quinn-portrait.png"
            alt="Quinn Fleur"
            fill
            className="object-cover object-top"
            sizes="(min-width: 768px) 280px, 100vw"
            priority
          />
        </div>
        <div>
          <h1 className="portfolio-section-heading text-left md:mb-3">Want to trade with me?</h1>
          <p className="mb-6 text-xl text-neon-cyan md:text-2xl">
            OR just help me out/get me something?
          </p>
          <p className="mb-4 text-lg text-white/80">
            If you&apos;d like to initiate a trade, click one of the tradable options here and a form
            will populate at the bottom to finalize!
          </p>
          <HelpListSignup />
        </div>
      </section>

      <ContentPanel className="space-y-4 text-lg leading-relaxed text-white/85">
        <p>
          I love making things, sharing resources, helping people figure stuff out, and finding
          little ways to make someone&apos;s day better. Unfortunately, I&apos;m also really good at
          doing too much.
        </p>
        <p>
          As a disabled person who loves helping others, I&apos;ve had to learn that community care
          means making sure my needs get met, too. I can&apos;t pour from an empty teapot,
          y&apos;know?
        </p>
        <p>So, welcome to my little corner of mutual aid, gift ideas, and trading!</p>
        <p>
          This page is part wishlist, part practical guide to making my life easier, and part
          invitation to exchange our skills, resources, and little joys.
        </p>
        <p>
          Whether you want to trade handmade goodies, exchange skills, help me tackle a chore,
          surprise me with something thoughtful, or just buy me some tea, you&apos;ll find plenty of
          ideas here.
        </p>
        <p>
          You don&apos;t have to spend money to show someone (me) you care. Sometimes helping me get
          the dishes done means more than any present could.
        </p>
        <p>
          And if you&apos;ve got something you&apos;d like to trade that isn&apos;t on this page?
          Ask me or add it to the form below! I&apos;m always interested in creative exchanges.
        </p>
      </ContentPanel>

      <ContentPanel className="space-y-5">
        <h2 className="resume-section-heading">Labor</h2>
        <p className="text-lg leading-relaxed text-white/85">
          Ya boi is disabled and sometimes keeping up with adult life takes more energy than I have.
          One of the most meaningful ways you can support me is by helping me get some of those
          tasks done.
        </p>
        <p className="text-lg leading-relaxed text-white/85">
          You don&apos;t have to be an expert, and it doesn&apos;t have to be a huge commitment.
          Even 20 minutes of help can make a difference.
        </p>
        <p className="font-semibold text-neon-cyan">I often need help with:</p>
        <ChoiceGrid
          items={laborTasks}
          selectedIds={laborTaskIds}
          onSelect={toggleLaborOffer}
          renderIcon={iconFor}
        />
      </ContentPanel>

      <ContentPanel className="space-y-5">
        <h2 className="resume-section-heading">Practical items I need / buy anyway</h2>
        <SuggestedLinks
          links={practicalLinks}
          selectedIds={wishlistItemIds}
          onSelect={toggleWishlistItem}
        />
      </ContentPanel>

      <ContentPanel className="space-y-4">
        <h2 className="resume-section-heading">Tea</h2>
        <p className="text-lg leading-relaxed text-white/85">
          I LOVE tea. I drink several cups a day, usually oolong. My daily driver is the Prince of
          Peace oolong and I go through it quite quickly. I drink both herbal and caffeinated teas
          and prefer loose leaf teas, though don&apos;t mind bagged tea either.
        </p>
        <h3 className="text-xl font-semibold text-neon-cyan">Suggested items</h3>
        <SuggestedLinks links={teaLinks} selectedIds={wishlistItemIds} onSelect={toggleWishlistItem} />
      </ContentPanel>

      <ContentPanel className="space-y-4">
        <h2 className="resume-section-heading">Tea accessories</h2>
        <p className="text-lg leading-relaxed text-white/85">
          I have been OBSESSED with Gong Fu tea service. There&apos;s something wonderful about
          slowing down, preparing tea intentionally, and experiencing how its flavor changes over
          multiple infusions.
        </p>
        <p className="text-lg leading-relaxed text-white/85">
          I would LOVE to build a Gong Fu tea setup of my own! A portable set would be ideal but a
          home set with a tray and tea pet appeals to me greatly as well.
        </p>

        <ExpandableSection title="What is Gong Fu tea?">
          <div className="space-y-3 text-white/85">
            <p>
              Gong Fu Cha (工夫茶) is a Chinese approach to preparing tea that emphasizes attention,
              technique, and repeated infusions.
            </p>
            <p>
              Rather than steeping a small amount of tea in a large pot for several minutes, Gong Fu
              brewing typically uses more tea, less water, and shorter steeping times.
            </p>
            <p>
              The same leaves can be brewed repeatedly, allowing you to experience how the tea&apos;s
              aroma, texture, and flavor develop over time.
            </p>
            <p>
              It&apos;s both a way of preparing tea and a lovely way to slow down and share an
              experience with others.
            </p>
            <p>
              You don&apos;t need an elaborate collection of equipment to get started. A gaiwan and a
              cup can be enough!
            </p>
          </div>
        </ExpandableSection>

        <h3 className="pt-2 text-xl font-semibold text-neon-cyan">What do you need for Gong Fu tea?</h3>

        <ExpandableSection title="Gaiwan — the brewing vessel">
          <div className="space-y-3 text-white/85">
            <p>A gaiwan is a small, usually lidded vessel used to brew tea.</p>
            <p>Traditional gaiwans have three parts: a bowl, a lid, and a saucer.</p>
            <p>
              The lid helps control the flow of tea while pouring, and the open design makes it easy
              to appreciate the leaves as they unfurl.
            </p>
            <p className="font-semibold text-neon-green">What I&apos;m looking for:</p>
            <p>
              I&apos;d particularly love an easy-pour gaiwan with straining holes near the lid or
              spout. I&apos;m interested in one with a capacity of more than 100 mL, ideally around
              150–300 mL. I like ceramic and porcelain designs, especially ones with interesting
              glazes or botanical details.
            </p>
            <p className="font-semibold text-neon-cyan">Suggested items</p>
            <SuggestedLinks
              links={gaiwanLinks}
              selectedIds={wishlistItemIds}
              onSelect={toggleWishlistItem}
            />
          </div>
        </ExpandableSection>

        <ExpandableSection title="Fairness cup">
          <div className="space-y-3 text-white/85">
            <p>
              A fairness cup, also called a gong dao bei, is a small pitcher used to collect brewed
              tea before serving it.
            </p>
            <p>
              Instead of pouring directly from the gaiwan into several cups, you first pour the tea
              into the fairness cup. This ensures everyone receives tea with approximately the same
              strength and flavor.
            </p>
            <p>It&apos;s particularly useful when sharing tea with friends.</p>
            <button
              type="button"
              aria-pressed={wishlistItemIds.includes('fairness-cup')}
              onClick={() => {
                toggleWishlistItem({ id: 'fairness-cup' })
              }}
              className={`quiz-chip ${
                wishlistItemIds.includes('fairness-cup')
                  ? 'border-neon-green bg-neon-green/20 text-neon-green'
                  : 'border-neon-cyan/30 text-white/85'
              }`}
            >
              {wishlistItemIds.includes('fairness-cup') ? 'Added to form' : 'Add fairness cup to form'}
            </button>
          </div>
        </ExpandableSection>

        <ExpandableSection title="Tea cups">
          <div className="space-y-3 text-white/85">
            <p>Gong Fu tea cups are typically much smaller than Western-style mugs.</p>
            <p>
              Because the tea is brewed in multiple concentrated infusions, small cups allow you to
              appreciate each round without drinking a huge amount at once.
            </p>
            <p>
              I&apos;d love a set of matching or complementary cups, ideally enough to share tea with
              a few friends.
            </p>
            <button
              type="button"
              aria-pressed={wishlistItemIds.includes('tea-cups')}
              onClick={() => {
                toggleWishlistItem({ id: 'tea-cups' })
              }}
              className={`quiz-chip ${
                wishlistItemIds.includes('tea-cups')
                  ? 'border-neon-green bg-neon-green/20 text-neon-green'
                  : 'border-neon-cyan/30 text-white/85'
              }`}
            >
              {wishlistItemIds.includes('tea-cups') ? 'Added to form' : 'Add tea cups to form'}
            </button>
          </div>
        </ExpandableSection>

        <ExpandableSection title="Tea tray">
          <div className="space-y-3 text-white/85">
            <p>
              A tea tray, or cha pan/chaban, provides a dedicated surface for preparing and serving
              tea. Many Gong Fu setups involve rinsing teaware, warming cups, and pouring away excess
              water. A tea tray helps contain that water and keeps the brewing area tidy.
            </p>
            <p className="font-semibold text-neon-green">Bamboo and wood</p>
            <p>
              Traditional-looking, warm, and beautiful. Bamboo trays are popular, but they need to
              be emptied and thoroughly dried after use to prevent mold, warping, and deterioration.
            </p>
            <p className="font-semibold text-neon-green">Stone and ceramic</p>
            <p>
              Often heavier and more substantial, these can create a beautiful permanent tea
              station. They&apos;re generally resistant to moisture, although weight and fragility
              can make them less convenient for travel.
            </p>
            <p className="font-semibold text-neon-green">Plastic reservoir trays</p>
            <p>
              Some trays combine a bamboo or other decorative top with a removable plastic water
              reservoir. These are appealing because they&apos;re relatively easy to clean and
              maintain.
            </p>
            <p className="font-semibold text-neon-green">What I&apos;d love:</p>
            <p>
              For home, a medium-sized tray with enough room for a gaiwan, fairness cup, several tea
              cups, and a tea pet. Ideally with a plastic or non-wooden tray to hold the water. For
              travel, a compact tray that packs neatly with the rest of the tea set would be
              wonderful.
            </p>
            <p className="font-semibold text-neon-cyan">Suggested items</p>
            <SuggestedLinks links={trayLinks} selectedIds={wishlistItemIds} onSelect={toggleWishlistItem} />
          </div>
        </ExpandableSection>

        <ExpandableSection title="Tea pets">
          <div className="space-y-3 text-white/85">
            <p>Okay, these might be my favorite part.</p>
            <p>
              Tea pets are small decorative figures that live on your tea tray. They&apos;re often
              made from unglazed clay or ceramic and can take the form of animals, mythical
              creatures, or other symbolic figures.
            </p>
            <p>
              During tea service, pouring leftover tea or rinse water over tea pets is part of the
              charm! Some people use the first rinse of their tea leaves for this purpose, although
              not every tea or brewing style requires discarding the first infusion.
            </p>
            <p>
              Over time, unglazed clay tea pets may develop a patina from repeated exposure to tea.
              I have a particular interest in tea pets that pick up patina well, like the white
              articulated dragon.
            </p>
            <p className="font-semibold text-neon-green">My favorites?</p>
            <p>
              Little creatures with personality! Rats, mice, dogs, highland cows, and especially
              round, silly-looking animals. The more charmingly ridiculous, the better.
            </p>
            <p className="font-semibold text-neon-cyan">Suggested items</p>
            <SuggestedLinks
              links={teaPetLinks}
              selectedIds={wishlistItemIds}
              onSelect={toggleWishlistItem}
            />
          </div>
        </ExpandableSection>

        <ExpandableSection title="Travel tea sets">
          <div className="space-y-3 text-white/85">
            <p>
              I&apos;d love a compact set that makes it easy to bring tea to friends&apos; houses,
              parks, picnics, and other little adventures. Ideally, it would include a gaiwan or
              small brewing vessel, multiple cups, and a protective carrying case. A matching compact
              tea tray would be a huge bonus.
            </p>
            <p>
              The goal is something that makes sharing tea easy without requiring me to pack half my
              kitchen.
            </p>
            <p className="font-semibold text-neon-cyan">Suggested items</p>
            <SuggestedLinks
              links={travelSetLinks}
              selectedIds={wishlistItemIds}
              onSelect={toggleWishlistItem}
            />
          </div>
        </ExpandableSection>
      </ContentPanel>

      <ContentPanel className="space-y-5">
        <h2 className="resume-section-heading">Little things I like</h2>
        <ChoiceGrid
          items={littleThings}
          selectedIds={wishlistItemIds}
          onSelect={toggleWishlistItem}
          renderIcon={iconFor}
        />
      </ContentPanel>

      <ContentPanel className="space-y-5">
        <h2 className="resume-section-heading">Wishlist picks</h2>
        <SuggestedLinks
          links={extraWishlistLinks}
          selectedIds={wishlistItemIds}
          onSelect={toggleWishlistItem}
        />
      </ContentPanel>

      <ContentPanel className="space-y-5 text-lg leading-relaxed text-white/85">
        <h2 className="resume-section-heading">Neuroqueer Apothecary things</h2>
        <p className="text-xl font-semibold text-neon-cyan">
          Skills, time, and care in exchange for guides, coaching, credit, or a mix we name out loud.
        </p>
        <p>
          The{' '}
          <a href={nqaSite} className="content-link" target="_blank" rel="noopener noreferrer">
            Neuroqueer Apothecary
          </a>{' '}
          is mostly me (Quinn), a laptop, and a lot of community knowledge. Money helps. So does
          someone who can post, draw a mark, run the shop for a week, or use a resource and say
          &ldquo;this part is a mess.&rdquo;
        </p>
        <p>
          This is a trade board, not a job listing and not unpaid homework. If you have capacity and
          a skill we need, we figure out what you get back: free access to a guide, a coaching
          session, a portfolio credit, your name in the acknowledgements, or something else that
          feels even. If you need to stop, you stop. Disabled time is real here and your spoons are
          valuable.
        </p>
        <p>
          Email{' '}
          <a href="mailto:quinndelafleur@gmail.com" className="content-link">
            quinndelafleur@gmail.com
          </a>{' '}
          with which lane you are offering and what you would want in return. Instagram is{' '}
          <a
            href="https://www.instagram.com/neuroqueerapothecary"
            className="content-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            @neuroqueerapothecary
          </a>
          ; TikTok is{' '}
          <a
            href="https://www.tiktok.com/@neuroqueer.apothecary"
            className="content-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            @neuroqueer.apothecary
          </a>
          . You can also pick a lane below and send it through the form.
        </p>
        <h3 className="text-xl font-semibold text-neon-green">What would help right now</h3>
        <p>A list of trades that would actually move the business, not a wishlist of vibes.</p>
        <OptionChips
          options={nqaHelpLanes}
          selectedIds={nqaHelpIds}
          onChange={({ selectedIds }) => {
            setNqaHelpIds(selectedIds)
            if (selectedIds.length > 0) {
              selectNqaOffer()
            }
            if (!selectedIds.includes(nqaProductTestingId)) {
              setNqaTestIds([])
            }
            scrollToForm()
          }}
        />
        <ExpandableSection title="Product testing">
          <div className="space-y-5">
            <p>
              Testers get the resource (or the relevant stretch of it) without paying, use it the way
              they actually would, and send notes. Confusing, missing, inaccessible, too long, too
              clinical, or &ldquo;I needed this yesterday and could not find it&rdquo; are all useful.
              You do not have to be an expert, just someone who will be honest.
            </p>
            <p>
              Why you might benefit: you get the thing you were going to need anyway, you shape the
              next version before it hardens, and if you want your name on it, we can put it there.
            </p>
            <ul className="space-y-6">
              {nqaTestProducts.map((product) => {
                const isSelected = nqaTestIds.includes(product.id)
                return (
                  <li key={product.id} className="space-y-3">
                    <a
                      href={product.href}
                      className="content-link text-xl font-semibold"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {product.name}
                    </a>
                    <p>{product.whyTest}</p>
                    <button
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => {
                        toggleNqaTest({ id: product.id })
                      }}
                      className={`quiz-chip ${
                        isSelected
                          ? 'border-neon-green bg-neon-green/20 text-neon-green'
                          : 'border-neon-cyan/30 text-white/85'
                      }`}
                    >
                      {isSelected ? 'Added to form' : 'Add to form'}
                    </button>
                  </li>
                )
              })}
            </ul>
            <p>
              Say which title you want to test and how you would use it. One product is plenty. If
              you have capacity for more than one, say that too.
            </p>
            <div className="flex justify-center pt-2">
              <button type="button" onClick={offerToTestAProduct} className="project-visit-button">
                Offer to test a product →
              </button>
            </div>
          </div>
        </ExpandableSection>
      </ContentPanel>

      <ContentPanel className="space-y-4 text-lg leading-relaxed text-white/85">
        <h2 className="resume-section-heading">Not sure what to get?</h2>
        <p>Ask me!</p>
        <p>
          I love thoughtful surprises, especially when someone finds something unusual and thinks,
          &ldquo;Oh, Quinn would LOVE this.&rdquo;
        </p>
        <p>
          And remember: you don&apos;t have to buy me anything. Spending time together, helping me
          with a task, or trading something you&apos;ve made is just as meaningful.
        </p>
      </ContentPanel>

      <ContentPanel className="scroll-mt-28 space-y-5">
        <section ref={formRef} id="trading-form" className="space-y-5">
          <h2 className="resume-section-heading">Let&apos;s make it happen</h2>
          <label className="block">
            <span className="mb-1.5 block text-sm uppercase tracking-wide text-neon-cyan">Name</span>
            <input
              className="quiz-field"
              value={name}
              onChange={(event) => {
                setName(event.target.value)
              }}
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm uppercase tracking-wide text-neon-cyan">Email</span>
            <input
              className="quiz-field"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => {
                setEmail(event.target.value)
              }}
            />
          </label>
          <fieldset>
            <legend className="mb-2 text-sm uppercase tracking-wide text-neon-cyan">
              What are you interested in from Quinn?
            </legend>
            <p className="mb-3 text-sm text-white/60">
              Multi-select from the gifts Quinn makes.
            </p>
            <OptionChips
              options={giftCategories.map((category) => {
                return { id: category.id, label: category.label }
              })}
              selectedIds={giftInterests}
              onChange={({ selectedIds }) => {
                setGiftInterests(selectedIds)
              }}
            />
          </fieldset>
          <p className="text-sm text-white/70">
            Not sure what you want or want to send me your preferences?{' '}
            <a href="/gifts" className="content-link">
              Take my gift creation quiz!
            </a>
          </p>
          <fieldset>
            <legend className="mb-2 text-sm uppercase tracking-wide text-neon-cyan">
              What can you offer?
            </legend>
            <p className="mb-3 text-sm text-white/60">
              Pick a category. Clicking a labor task, wishlist item, or Neuroqueer Apothecary lane
              above selects the matching option here.
            </p>
            <OptionChips
              options={tradingOfferOptions}
              selectedIds={offerIds}
              onChange={({ selectedIds }) => {
                setOfferIds(selectedIds)
                if (!selectedIds.includes(wishlistOfferId)) {
                  setWishlistItemIds([])
                }
                if (!selectedIds.includes(laborOfferId)) {
                  setLaborTaskIds([])
                }
                if (!selectedIds.includes(nqaOfferId)) {
                  setNqaHelpIds([])
                  setNqaTestIds([])
                }
              }}
            />
          </fieldset>
          {offerIds.includes(nqaOfferId) ? (
            <>
              <fieldset>
                <legend className="mb-2 text-sm uppercase tracking-wide text-neon-cyan">
                  Neuroqueer Apothecary help
                </legend>
                <p className="mb-3 text-sm text-white/60">
                  Which lane are you offering? Add what you want in return in notes.
                </p>
                <OptionChips
                  options={nqaHelpLanes}
                  selectedIds={nqaHelpIds}
                  onChange={({ selectedIds }) => {
                    setNqaHelpIds(selectedIds)
                    if (!selectedIds.includes(nqaProductTestingId)) {
                      setNqaTestIds([])
                    }
                  }}
                />
              </fieldset>
              {nqaHelpIds.includes(nqaProductTestingId) ? (
                <fieldset>
                  <legend className="mb-2 text-sm uppercase tracking-wide text-neon-cyan">
                    Products to test
                  </legend>
                  <p className="mb-3 text-sm text-white/60">
                    One product is plenty. Say in notes how you would use it.
                  </p>
                  <OptionChips
                    options={nqaTestProducts.map((product) => {
                      return { id: product.id, label: product.name }
                    })}
                    selectedIds={nqaTestIds}
                    onChange={({ selectedIds }) => {
                      setNqaTestIds(selectedIds)
                    }}
                  />
                </fieldset>
              ) : null}
            </>
          ) : null}
          <fieldset>
            <legend className="mb-2 text-sm uppercase tracking-wide text-neon-cyan">
              Is this a gift, trade, or offer of help?
            </legend>
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: 'gift', label: 'Gift' },
                  { id: 'trade', label: 'Trade' },
                  { id: 'help', label: 'Offer of help' },
                ] as Array<{ id: TradingIntent; label: string }>
              ).map((option) => {
                const isSelected = intent === option.id
                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => {
                      setIntent(option.id)
                    }}
                    className={`quiz-chip ${
                      isSelected
                        ? 'border-neon-green bg-neon-green/20 text-neon-green'
                        : 'border-neon-cyan/30 text-white/85'
                    }`}
                  >
                    {option.label}
                  </button>
                )
              })}
            </div>
          </fieldset>
          <label className="block">
            <span className="mb-1.5 block text-sm uppercase tracking-wide text-neon-cyan">Notes</span>
            <textarea
              className="quiz-field min-h-32"
              value={notes}
              placeholder="Something that isn’t listed, timing, access needs, or a surprise idea…"
              onChange={(event) => {
                setNotes(event.target.value)
              }}
            />
          </label>
          <label className="flex cursor-pointer items-start gap-3 text-white/85">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 accent-neon-green"
              checked={joinHelpList}
              onChange={(event) => {
                setJoinHelpList(event.target.checked)
              }}
            />
            <span>Join the email list for updates when quinn needs help!</span>
          </label>
          {status === 'error' ? <p className="text-sm text-red-300">{errorMessage}</p> : null}
          <div className="flex justify-center pt-2">
            <button
              type="button"
              onClick={() => {
                void handleSubmit()
              }}
              disabled={status === 'sending'}
              className="project-visit-button disabled:opacity-60"
            >
              {status === 'sending' ? 'Sending…' : 'Send to Quinn'}
            </button>
          </div>
        </section>
      </ContentPanel>
    </div>
  )
}
