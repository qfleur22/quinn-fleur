'use client'

import { useState } from 'react'
import { MultiChip } from '@/components/portfolio/multi-chip'
import { SelectableOption } from '@/components/portfolio/selectable-option'
import { TriStateRow } from '@/components/portfolio/tri-state-row'
import {
  alcoholDrinkOptions,
  alcoholGiftStyleOptions,
  alcoholInterestOptions,
  bitternessLevels,
  dietaryOptions,
  flavorComboPicks,
  flavorGroups,
  foodSoundOptions,
  giftCategories,
  giftDirections,
  giftVibePicks,
  herbalConsultOptions,
  herbalInterestOptions,
  herbalIntentionOptions,
  herbalPreparationOptions,
  magicGiftOptions,
  magicIntentionOptions,
  magicInterestOptions,
  pepperOptions,
  perpetualKitOptions,
  plantPicks,
  preferredAlcoholOptions,
  scentFamilyGroups,
  scentMoodOptions,
  scentStrengthOptions,
  specialtySyrups,
  spiceLevels,
  sweetnessLevels,
} from '@/data/gifts-quiz'
import { GiftsQuizAnswers, QuizOption } from '@/models/gifts-quiz'
import { InterestLevel } from '@/models/interest-level'
import { emptyGiftsAnswers } from '@/utils/empty-gifts-answers'
import { getQuizUnlocks } from '@/utils/gifts-unlocks'
import { submitGiftsQuiz } from '@/utils/submit-gifts-quiz'
import { toggleListValue } from '@/utils/toggle-list-value'

const spiceAccent = [
  'border-green-400 bg-green-400/15 text-green-200',
  'border-yellow-300 bg-yellow-300/15 text-yellow-100',
  'border-orange-400 bg-orange-400/15 text-orange-200',
  'border-red-500 bg-red-500/15 text-red-300',
  'border-red-700 bg-red-700/20 text-red-200',
]

const spiceDots = ['#4ade80', '#fde047', '#fb923c', '#f87171', '#b91c1c']

export const GiftsQuiz = () => {
  const [answers, setAnswers] = useState<GiftsQuizAnswers>(() => {
    return emptyGiftsAnswers()
  })
  const [helpId, setHelpId] = useState('')
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const unlocks = getQuizUnlocks({ categoryIds: answers.categories })
  const hasCategories = answers.categories.length > 0
  const showAlcoholDetails =
    answers.drinksAlcohol === 'yes' || answers.drinksAlcohol === 'sometimes'
  const showHerbalDetails =
    answers.herbalInterest === 'yes' ||
    answers.herbalInterest === 'maybe' ||
    answers.herbalInterest === 'topical-only'
  const showMagicDetails =
    answers.magicInterest === 'yes' || answers.magicInterest === 'curious'

  const updateAnswers = ({ patch }: { patch: Partial<GiftsQuizAnswers> }) => {
    setAnswers((current) => {
      return { ...current, ...patch }
    })
  }

  const toggleHelp = ({ id }: { id: string }) => {
    setHelpId((current) => {
      return current === id ? '' : id
    })
  }

  const handleInterest = ({
    field,
    id,
    level,
  }: {
    field: 'flavors' | 'scentFamilies'
    id: string
    level: InterestLevel
  }) => {
    setAnswers((current) => {
      return {
        ...current,
        [field]: {
          ...current[field],
          [id]: level,
        },
      }
    })
  }

  const handleSubmit = async () => {
    if (!answers.name.trim()) {
      setStatus('error')
      setErrorMessage('Please add your name at the top.')
      return
    }
    if (answers.emailCopy && !answers.visitorEmail.trim()) {
      setStatus('error')
      setErrorMessage('Add an email if you want a copy of your answers.')
      return
    }

    setStatus('sending')
    setErrorMessage('')
    try {
      await submitGiftsQuiz({ answers })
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
      <div className="content-panel text-center">
        <h2 className="mb-3 text-3xl font-bold text-neon-green">Got it.</h2>
        <p className="text-lg text-white/80">
          I have your answers
          {answers.emailCopy ? ' and a copy is on the way to you' : ''}. Expect weird and wonderful
          things.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      <section className="content-panel space-y-3">
        <h2 className="text-2xl font-bold text-neon-green">Your name</h2>
        <label className="block">
          <span className="sr-only">Name</span>
          <input
            className="quiz-field"
            autoComplete="name"
            value={answers.name}
            onChange={(event) => {
              updateAnswers({ patch: { name: event.target.value } })
            }}
            placeholder="What should I call you?"
          />
        </label>
      </section>

      {answers.name.trim() ? (
        <section className="content-panel space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">Would you rather</h2>
          <p className="text-white/70">
            Pick exactly what you receive, give a general direction, or let me surprise you.
          </p>
          <OptionList
            options={giftDirections}
            selectedIds={answers.direction ? [answers.direction] : []}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({ patch: { direction: id } })
            }}
          />
        </section>
      ) : null}

      {answers.direction ? (
        <section className="content-panel space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">First, what sounds good?</h2>
          <p className="text-white/70">Pick as many as you like. Matching questions unlock below.</p>
          <OptionList
            options={giftCategories}
            selectedIds={answers.categories}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({
                patch: { categories: toggleListValue({ values: answers.categories, value: id }) },
              })
            }}
          />
        </section>
      ) : null}

      {unlocks.questionA ? (
        <section className="content-panel space-y-6">
          <h2 className="text-2xl font-bold text-neon-green">What flavors do you love?</h2>
          <p className="text-white/70">
            Each chip cycles: green = very interested, yellow = somewhat interested, red = not
            interested, then clears.
          </p>
          {flavorGroups.map((group) => {
            return (
              <div key={group.id} className="space-y-3">
                <h3 className="text-lg font-semibold text-neon-cyan">{group.label}</h3>
                {group.subgroups?.map((subgroup) => {
                  return (
                    <div key={subgroup.id} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <p className="shrink-0 text-sm font-medium text-white/80 sm:w-32">
                        {subgroup.label}
                      </p>
                      <TriStateRow
                        items={subgroup.items}
                        values={answers.flavors}
                        onChange={({ id, level }) => {
                          handleInterest({ field: 'flavors', id, level })
                        }}
                      />
                    </div>
                  )
                })}
                {group.items.length > 0 ? (
                  <TriStateRow
                    items={group.items}
                    values={answers.flavors}
                    onChange={({ id, level }) => {
                      handleInterest({ field: 'flavors', id, level })
                    }}
                  />
                ) : null}
              </div>
            )
          })}
        </section>
      ) : null}

      {unlocks.questionB ? (
        <section className="content-panel space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">How spicy do you like things?</h2>
          <div className="space-y-3">
            {spiceLevels.map((option, index) => {
              return (
                <SelectableOption
                  key={option.id}
                  option={option}
                  isSelected={answers.spiceLevel === option.id}
                  isHelpOpen={helpId === option.id}
                  onToggleHelp={() => {
                    toggleHelp({ id: option.id })
                  }}
                  accentClassName={spiceAccent[index]}
                  prefix={
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-3 w-3 rounded-full"
                      style={{ backgroundColor: spiceDots[index] }}
                    />
                  }
                  onSelect={() => {
                    updateAnswers({ patch: { spiceLevel: option.id } })
                  }}
                />
              )
            })}
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-neon-cyan">Favorite peppers</h3>
            <MultiChip
              options={pepperOptions}
              values={answers.favoritePeppers}
              onChange={({ values }) => {
                updateAnswers({ patch: { favoritePeppers: values } })
              }}
            />
          </div>
        </section>
      ) : null}

      {unlocks.questionC ? (
        <section className="content-panel space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">How sweet do you like things?</h2>
          <OptionList
            options={sweetnessLevels}
            selectedIds={answers.sweetness ? [answers.sweetness] : []}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({ patch: { sweetness: id } })
            }}
          />
        </section>
      ) : null}

      {unlocks.questionD ? (
        <section className="content-panel space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">Do you enjoy bitter flavors?</h2>
          <OptionList
            options={bitternessLevels}
            selectedIds={answers.bitterness ? [answers.bitterness] : []}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({ patch: { bitterness: id } })
            }}
          />
        </section>
      ) : null}

      {unlocks.sectionA ? (
        <section className="content-panel space-y-5">
          <h2 className="text-2xl font-bold text-neon-green">Alcohol & infusions</h2>
          <h3 className="text-lg font-semibold text-neon-cyan">Do you drink alcohol?</h3>
          <OptionList
            options={alcoholDrinkOptions}
            selectedIds={answers.drinksAlcohol ? [answers.drinksAlcohol] : []}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({ patch: { drinksAlcohol: id } })
            }}
          />
          {answers.drinksAlcohol === 'no' || answers.drinksAlcohol === 'alcohol-free' ? (
            <p className="text-white/70">
              I will keep this alcohol-free. Mocktail kits and mixers can still show up in other
              sections.
            </p>
          ) : null}
          {showAlcoholDetails ? (
            <>
              <h3 className="text-lg font-semibold text-neon-cyan">What interests you?</h3>
              <OptionList
                options={alcoholInterestOptions}
                selectedIds={answers.alcoholInterests}
                helpId={helpId}
                onToggleHelp={toggleHelp}
                onSelect={({ id }) => {
                  updateAnswers({
                    patch: {
                      alcoholInterests: toggleListValue({
                        values: answers.alcoholInterests,
                        value: id,
                      }),
                    },
                  })
                }}
              />
              <h3 className="text-lg font-semibold text-neon-cyan">What alcohol do you prefer?</h3>
              <MultiChip
                options={preferredAlcoholOptions}
                values={answers.preferredAlcohol}
                onChange={({ values }) => {
                  updateAnswers({ patch: { preferredAlcohol: values } })
                }}
              />
              <h3 className="text-lg font-semibold text-neon-cyan">Would you like</h3>
              <OptionList
                options={alcoholGiftStyleOptions}
                selectedIds={answers.alcoholGiftStyle}
                helpId={helpId}
                onToggleHelp={toggleHelp}
                onSelect={({ id }) => {
                  updateAnswers({
                    patch: {
                      alcoholGiftStyle: toggleListValue({
                        values: answers.alcoholGiftStyle,
                        value: id,
                      }),
                    },
                  })
                }}
              />
            </>
          ) : null}
        </section>
      ) : null}

      {unlocks.sectionB ? (
        <section className="content-panel space-y-5">
          <h2 className="text-2xl font-bold text-neon-green">Herbal remedies & apothecary</h2>
          <OptionList
            options={herbalInterestOptions}
            selectedIds={answers.herbalInterest ? [answers.herbalInterest] : []}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({ patch: { herbalInterest: id } })
            }}
          />
          {showHerbalDetails ? (
            <>
              <h3 className="text-lg font-semibold text-neon-cyan">
                What kinds of preparations interest you?
              </h3>
              <div className="space-y-3">
                {herbalPreparationOptions.map((option) => {
                  const isTopical =
                    option.kind === 'topical' || option.kind === 'aromatic'
                  const highlight = answers.herbalInterest === 'topical-only' && isTopical
                  return (
                    <SelectableOption
                      key={option.id}
                      option={option}
                      isSelected={answers.herbalPreparations.includes(option.id)}
                      isHelpOpen={helpId === option.id}
                      accentClassName={
                        highlight
                          ? 'border-neon-cyan bg-neon-cyan/20 text-neon-cyan'
                          : undefined
                      }
                      onToggleHelp={() => {
                        toggleHelp({ id: option.id })
                      }}
                      onSelect={() => {
                        updateAnswers({
                          patch: {
                            herbalPreparations: toggleListValue({
                              values: answers.herbalPreparations,
                              value: option.id,
                            }),
                          },
                        })
                      }}
                    />
                  )
                })}
              </div>
              <h3 className="text-lg font-semibold text-neon-cyan">
                What experiences or intentions interest you?
              </h3>
              <MultiChip
                options={herbalIntentionOptions}
                values={answers.herbalIntentions}
                onChange={({ values }) => {
                  updateAnswers({ patch: { herbalIntentions: values } })
                }}
              />
            </>
          ) : null}
        </section>
      ) : null}

      {unlocks.sectionC ? (
        <section className="content-panel space-y-5">
          <h2 className="text-2xl font-bold text-neon-green">Magic & witchy things</h2>
          <OptionList
            options={magicInterestOptions}
            selectedIds={answers.magicInterest ? [answers.magicInterest] : []}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({ patch: { magicInterest: id } })
            }}
          />
          {showMagicDetails ? (
            <>
              <h3 className="text-lg font-semibold text-neon-cyan">
                What intentions resonate with you?
              </h3>
              <MultiChip
                options={magicIntentionOptions}
                values={answers.magicIntentions}
                onChange={({ values }) => {
                  updateAnswers({ patch: { magicIntentions: values } })
                }}
              />
              <h3 className="text-lg font-semibold text-neon-cyan">What would you enjoy?</h3>
              <OptionList
                options={magicGiftOptions}
                selectedIds={answers.magicGifts}
                helpId={helpId}
                onToggleHelp={toggleHelp}
                onSelect={({ id }) => {
                  updateAnswers({
                    patch: {
                      magicGifts: toggleListValue({ values: answers.magicGifts, value: id }),
                    },
                  })
                }}
              />
            </>
          ) : null}
        </section>
      ) : null}

      {unlocks.sectionD ? (
        <section className="content-panel space-y-6">
          <h2 className="text-2xl font-bold text-neon-green">Scents & perfume oils</h2>
          <p className="text-white/70">
            Scent-family chips cycle green / yellow / red the same way as flavors.
          </p>
          {scentFamilyGroups.map((group) => {
            return (
              <div key={group.id} className="space-y-3">
                <h3 className="text-lg font-semibold text-neon-cyan">{group.label}</h3>
                {group.subgroups?.map((subgroup) => {
                  return (
                    <div key={subgroup.id} className="flex flex-col gap-2 sm:flex-row sm:items-center">
                      <p className="shrink-0 text-sm font-medium text-white/80 sm:w-32">
                        {subgroup.label}
                      </p>
                      <TriStateRow
                        items={subgroup.items}
                        values={answers.scentFamilies}
                        onChange={({ id, level }) => {
                          handleInterest({ field: 'scentFamilies', id, level })
                        }}
                      />
                    </div>
                  )
                })}
                <TriStateRow
                  items={group.items}
                  values={answers.scentFamilies}
                  onChange={({ id, level }) => {
                    handleInterest({ field: 'scentFamilies', id, level })
                  }}
                />
              </div>
            )
          })}
          <h3 className="text-lg font-semibold text-neon-cyan">What kind of scent would you want?</h3>
          <MultiChip
            options={scentMoodOptions}
            values={answers.scentMoods}
            onChange={({ values }) => {
              updateAnswers({ patch: { scentMoods: values } })
            }}
          />
          <h3 className="text-lg font-semibold text-neon-cyan">Do you prefer subtle or strong scents?</h3>
          <OptionList
            options={scentStrengthOptions}
            selectedIds={answers.scentStrength ? [answers.scentStrength] : []}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({ patch: { scentStrength: id } })
            }}
          />
        </section>
      ) : null}

      {unlocks.sectionE ? (
        <section className="content-panel space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">Food & edible gifts</h2>
          <p className="text-white/70">What sounds delicious?</p>
          <MultiChip
            options={foodSoundOptions}
            values={answers.foodSounds}
            onChange={({ values }) => {
              updateAnswers({ patch: { foodSounds: values } })
            }}
          />
          <p className="text-white/80">
            Specialty syrups I already love making:{' '}
            <span className="text-neon-cyan">{specialtySyrups.join(', ')}</span>. Almost any
            combination is possible.
          </p>
        </section>
      ) : null}

      {unlocks.sectionF ? (
        <section className="content-panel space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">Gifts that keep on giving</h2>
          <OptionList
            options={perpetualKitOptions}
            selectedIds={answers.perpetualKits}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({
                patch: {
                  perpetualKits: toggleListValue({ values: answers.perpetualKits, value: id }),
                },
              })
            }}
          />
        </section>
      ) : null}

      {hasCategories ? (
        <section className="content-panel space-y-5">
          <h2 className="text-2xl font-bold text-neon-green">
            Allergies, dietary needs & sensitivities
          </h2>
          <p className="text-white/70">
            Anything I should know before making food, drink, scent, or skin products?
          </p>
          <MultiChip
            options={dietaryOptions}
            values={answers.dietaryNeeds}
            onChange={({ values }) => {
              updateAnswers({ patch: { dietaryNeeds: values } })
            }}
          />
          {answers.dietaryNeeds.includes('Other') ? (
            <input
              className="quiz-field"
              value={answers.dietaryOther}
              placeholder="Other dietary notes"
              onChange={(event) => {
                updateAnswers({ patch: { dietaryOther: event.target.value } })
              }}
            />
          ) : null}
          <label className="block space-y-2">
            <span className="text-lg font-semibold text-neon-cyan">
              Ingredients, herbs, scents, or flavors to avoid
            </span>
            <textarea
              className="quiz-field min-h-24"
              value={answers.avoidIngredients}
              onChange={(event) => {
                updateAnswers({ patch: { avoidIngredients: event.target.value } })
              }}
            />
          </label>
        </section>
      ) : null}

      {unlocks.questionE ? (
        <section className="content-panel space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">Herbal consult</h2>
          <p className="text-white/70">
            If herbal remedies are on the table, mark yes for a private consult before I make
            anything ingestible. You do not need to share medical details here.
          </p>
          <OptionList
            options={herbalConsultOptions}
            selectedIds={answers.herbalConsult ? [answers.herbalConsult] : []}
            helpId={helpId}
            onToggleHelp={toggleHelp}
            onSelect={({ id }) => {
              updateAnswers({ patch: { herbalConsult: id } })
            }}
          />
        </section>
      ) : null}

      {hasCategories ? (
        <section className="content-panel space-y-5">
          <h2 className="text-2xl font-bold text-neon-green">Optional taste-making</h2>
          <label className="block space-y-2">
            <span className="font-semibold text-neon-cyan">Favorite drink</span>
            <input
              className="quiz-field"
              value={answers.favoriteDrink}
              onChange={(event) => {
                updateAnswers({ patch: { favoriteDrink: event.target.value } })
              }}
            />
          </label>
          <label className="block space-y-2">
            <span className="font-semibold text-neon-cyan">Favorite dessert</span>
            <input
              className="quiz-field"
              value={answers.favoriteDessert}
              onChange={(event) => {
                updateAnswers({ patch: { favoriteDessert: event.target.value } })
              }}
            />
          </label>
          <div className="space-y-2">
            <p className="font-semibold text-neon-cyan">
              A flavor combination you have always wanted to try
            </p>
            <MultiChip
              options={flavorComboPicks}
              values={answers.flavorComboPicks}
              onChange={({ values }) => {
                updateAnswers({ patch: { flavorComboPicks: values } })
              }}
            />
            <input
              className="quiz-field"
              value={answers.flavorCombo}
              placeholder="Or describe your own"
              onChange={(event) => {
                updateAnswers({ patch: { flavorCombo: event.target.value } })
              }}
            />
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-neon-cyan">Herbs, flowers, or plants you love</p>
            <MultiChip
              options={plantPicks}
              values={answers.lovedPlantPicks}
              onChange={({ values }) => {
                updateAnswers({ patch: { lovedPlantPicks: values } })
              }}
            />
            <input
              className="quiz-field"
              value={answers.lovedPlants}
              placeholder="Anything else"
              onChange={(event) => {
                updateAnswers({ patch: { lovedPlants: event.target.value } })
              }}
            />
          </div>
          <div className="space-y-2">
            <p className="font-semibold text-neon-cyan">
              Practical, edible, magical, or completely unexpected?
            </p>
            <MultiChip
              options={giftVibePicks}
              values={answers.giftVibePicks}
              onChange={({ values }) => {
                updateAnswers({ patch: { giftVibePicks: values } })
              }}
            />
            <input
              className="quiz-field"
              value={answers.giftVibe}
              placeholder="Say more if you want"
              onChange={(event) => {
                updateAnswers({ patch: { giftVibe: event.target.value } })
              }}
            />
          </div>
        </section>
      ) : null}

      {hasCategories ? (
        <section className="content-panel space-y-4">
          <h2 className="text-2xl font-bold text-neon-green">Want a copy?</h2>
          <p className="text-white/70">
            Submitting sends your answers to Quinn. If you also want a copy, check the box below and
            add your email — Quinn still gets the original, and you get the same summary in your
            inbox.
          </p>
          <label className="flex items-center gap-3 text-white/85">
            <input
              type="checkbox"
              checked={answers.emailCopy}
              onChange={(event) => {
                updateAnswers({ patch: { emailCopy: event.target.checked } })
              }}
              className="h-4 w-4 accent-neon-green"
            />
            Email my answers to me as well
          </label>
          {answers.emailCopy ? (
            <input
              className="quiz-field"
              type="email"
              autoComplete="email"
              value={answers.visitorEmail}
              placeholder="you@example.com"
              onChange={(event) => {
                updateAnswers({ patch: { visitorEmail: event.target.value } })
              }}
            />
          ) : null}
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
              {status === 'sending' ? 'Sending…' : 'Submit to Quinn'}
            </button>
          </div>
        </section>
      ) : null}
    </div>
  )
}

const OptionList = ({
  options,
  selectedIds,
  helpId,
  onToggleHelp,
  onSelect,
}: {
  options: QuizOption[]
  selectedIds: string[]
  helpId: string
  onToggleHelp: ({ id }: { id: string }) => void
  onSelect: ({ id }: { id: string }) => void
}) => {
  return (
    <div className="space-y-3">
      {options.map((option) => {
        return (
          <SelectableOption
            key={option.id}
            option={option}
            isSelected={selectedIds.includes(option.id)}
            isHelpOpen={helpId === option.id}
            onToggleHelp={() => {
              onToggleHelp({ id: option.id })
            }}
            onSelect={() => {
              onSelect({ id: option.id })
            }}
          />
        )
      })}
    </div>
  )
}
