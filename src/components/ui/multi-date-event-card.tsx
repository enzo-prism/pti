"use client";

import type { ListedEventDate } from "@/data/events";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  MapPin,
  Phone,
  Mail,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { trackEventRegistrationClick } from "@/lib/analytics";
import { PHONE_NUMBER, PHONE_NUMBER_TEL } from "@/lib/constants";
import { parseEventDate } from "@/lib/dateUtils";
import { SITE_CONTACT_EMAIL } from "@/lib/siteMetadata";

const EVENT_REGISTRATION_MAILTO = `mailto:${SITE_CONTACT_EMAIL}?subject=Event Registration Inquiry`;

const eventTime = (date: string) => parseEventDate(date).getTime();

interface MultiDateEventCardProps {
  title: string;
  description:
    | string
    | {
        intro: string;
        learningPoints: string[];
      };
  type: "webinar" | "seminar" | "workshop" | "conference" | "dinner";
  registrationLink: string;
  eventDates: ListedEventDate[];
  soldOut: boolean;
  isPast: boolean;
  speakers?: Array<{
    name: string;
    title: string;
    imageUrl: string;
  }>;
  relatedLinks?: { label: string; href: string }[];
  getEventTypeColor: (type: string) => string;
}

export const MultiDateEventCard = ({
  title,
  description,
  type,
  registrationLink,
  eventDates,
  soldOut,
  isPast,
  speakers,
  relatedLinks,
  getEventTypeColor,
}: MultiDateEventCardProps) => {
  const [showPastEvents, setShowPastEvents] = useState(false);

  // Sort dates properly - upcoming first (chronologically), then past (reverse chronological)
  const upcomingDates = eventDates
    .filter((date) => !date.isPast)
    .sort((a, b) => eventTime(a.date) - eventTime(b.date));

  const pastDates = eventDates
    .filter((date) => date.isPast)
    .sort((a, b) => eventTime(b.date) - eventTime(a.date));

  const currentDates = upcomingDates.length > 0 ? upcomingDates : pastDates;
  const uniqueLocations = [
    ...new Set(currentDates.map((date) => date.location)),
  ];
  const locationText =
    uniqueLocations.length === 1
      ? uniqueLocations[0]
      : `${uniqueLocations.length} locations available`;
  const normalizedEventName = title.replace(/\s+/g, "_").toLowerCase();
  const requiresAvailabilityConfirmation =
    registrationLink.startsWith("mailto:");
  const isInternalRegistrationLink = registrationLink.startsWith("/");
  const registrationButtonLabel = registrationLink.includes(
    "/events/practice-transition-seminar",
  )
    ? "Register for a Seminar"
    : "Register Now";

  return (
    <div
      className={`relative rounded-xl transition-all duration-300 group z-10 ${
        isPast
          ? "bg-gray-50 border-2 border-dashed border-gray-300 shadow-none hover:shadow-sm"
          : "bg-white border-2 border-gray-200 shadow-sm hover:shadow-lg hover:border-primary/30"
      }`}
    >
      {/* Status Banner */}
      {isPast ? (
        <div className="absolute top-0 left-0 right-0 z-20 rounded-t-xl bg-gray-700 py-1.5 text-center text-[11px] font-bold uppercase tracking-[0.25em] text-white">
          {soldOut ? "Sold Out" : "Completed"}
        </div>
      ) : (
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-primary/70"></div>
      )}

      {/* Content wrapper */}
      <div
        className={`relative z-10 p-4 md:p-6 ${isPast ? "pt-11 md:pt-12" : ""}`}
      >
        {/* Event Header */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
          <div className="flex-1">
            <div className="mb-3 flex flex-wrap items-start gap-x-2 gap-y-2">
              <span
                className={`inline-flex max-w-full items-center rounded-full border px-3 py-1 text-center text-xs font-semibold capitalize leading-tight ${getEventTypeColor(type)}`}
              >
                {type}
              </span>
              {isPast ? (
                <span className="inline-flex max-w-full items-center rounded-full border border-gray-700 bg-gray-700 px-3 py-1 text-center text-xs font-semibold leading-tight text-white">
                  {soldOut ? "Sold Out" : "Completed"}
                </span>
              ) : (
                <span
                  className={`inline-flex max-w-full items-center rounded-full border px-3 py-1 text-center text-xs font-semibold leading-tight ${
                    requiresAvailabilityConfirmation
                      ? "bg-amber-100 text-amber-800 border-amber-200"
                      : "bg-green-100 text-green-700 border-green-200 animate-pulse"
                  }`}
                >
                  {requiresAvailabilityConfirmation
                    ? "Confirm availability"
                    : "Registration Open"}
                </span>
              )}
              <span className="inline-flex max-w-full items-center rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-center text-xs font-semibold leading-tight text-primary">
                {upcomingDates.length > 0
                  ? `${upcomingDates.length} upcoming ${upcomingDates.length === 1 ? "date" : "dates"}`
                  : `${pastDates.length} completed ${pastDates.length === 1 ? "date" : "dates"}`}
              </span>
            </div>
            <h3
              className={`text-lg md:text-xl font-semibold leading-tight ${
                isPast ? "text-gray-600" : "text-gray-900"
              }`}
            >
              {title}
            </h3>
          </div>
        </div>

        {/* Summary info for grouped events */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
          <div
            className={`flex items-center text-sm ${
              isPast ? "text-gray-500" : "text-gray-600"
            }`}
          >
            <Calendar
              size={16}
              className={`mr-2 flex-shrink-0 ${
                isPast ? "text-gray-400" : "text-primary"
              }`}
            />
            <span className={isPast ? "" : "font-medium"}>
              {upcomingDates.length > 0
                ? `Next: ${upcomingDates[0].date}`
                : `Last: ${pastDates[0]?.date}`}
            </span>
          </div>
          <div
            className={`flex items-center text-sm ${
              isPast ? "text-gray-500" : "text-gray-600"
            }`}
          >
            <Clock
              size={16}
              className={`mr-2 flex-shrink-0 ${
                isPast ? "text-gray-400" : "text-primary"
              }`}
            />
            <span>{currentDates[0]?.time}</span>
          </div>
          <div
            className={`flex items-center text-sm ${
              isPast ? "text-gray-500" : "text-gray-600"
            }`}
          >
            <MapPin
              size={16}
              className={`mr-2 flex-shrink-0 ${
                isPast ? "text-gray-400" : "text-primary"
              }`}
            />
            <span className="line-clamp-2">{locationText}</span>
          </div>
        </div>

        {/* Event Description */}
        <div className={`mb-4 ${isPast ? "text-gray-500" : "text-gray-600"}`}>
          {typeof description === "string" ? (
            <p className="text-sm leading-relaxed line-clamp-3">
              {description}
            </p>
          ) : (
            <div className="space-y-3">
              <p className="text-sm leading-relaxed">{description.intro}</p>
              <div>
                <p className="text-sm font-semibold mb-2">
                  At this seminar, you&apos;ll discover how to:
                </p>
                <ul className="text-sm space-y-1">
                  {description.learningPoints.map((point, index) => (
                    <li key={index} className="flex items-start">
                      <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-2 flex-shrink-0"></span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
        </div>

        {/* Individual Event Dates */}
        <div className="mb-4">
          <div className="mb-3">
            <h4
              className={`text-sm font-semibold ${
                isPast ? "text-gray-600" : "text-gray-900"
              }`}
            >
              {upcomingDates.length > 0
                ? "Upcoming Dates & Locations"
                : "Completed Dates & Locations"}
            </h4>
          </div>

          <div className="space-y-3">
            {/* Upcoming Events */}
            {upcomingDates.length > 0 && (
              <div className="space-y-2">
                {upcomingDates.map((eventDate, index) => (
                  <div
                    key={`upcoming-${eventDate.date}-${eventDate.time}-${eventDate.location}-${index}`}
                    className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border bg-primary/5 border-primary/20"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
                      <div className="flex items-center text-sm text-gray-700">
                        <Calendar size={14} className="mr-2 flex-shrink-0" />
                        <span className="font-medium">{eventDate.date}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <Clock size={14} className="mr-2 flex-shrink-0" />
                        <span>{eventDate.time}</span>
                      </div>
                      <div className="flex items-center text-sm text-gray-700">
                        <MapPin size={14} className="mr-2 flex-shrink-0" />
                        <span>{eventDate.location}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Past Events - Collapsible */}
            {pastDates.length > 0 && (
              <Collapsible
                open={showPastEvents}
                onOpenChange={setShowPastEvents}
              >
                <CollapsibleTrigger asChild>
                  <button
                    className={`flex items-center justify-between w-full p-3 rounded-lg border text-left transition-colors ${
                      isPast
                        ? "bg-gray-50 border-gray-200 hover:bg-gray-100"
                        : "bg-gray-50 border-gray-200 hover:bg-gray-100"
                    }`}
                  >
                    <span
                      className={`text-sm font-medium ${
                        isPast ? "text-gray-600" : "text-gray-700"
                      }`}
                    >
                      View {pastDates.length} completed event
                      {pastDates.length > 1 ? "s" : ""}
                    </span>
                    {showPastEvents ? (
                      <ChevronUp
                        size={16}
                        className={isPast ? "text-gray-400" : "text-gray-500"}
                      />
                    ) : (
                      <ChevronDown
                        size={16}
                        className={isPast ? "text-gray-400" : "text-gray-500"}
                      />
                    )}
                  </button>
                </CollapsibleTrigger>
                <CollapsibleContent className="space-y-2 mt-2">
                  {pastDates.map((eventDate, index) => (
                    <div
                      key={`past-${eventDate.date}-${eventDate.time}-${eventDate.location}-${index}`}
                      className="flex flex-col sm:flex-row sm:items-center justify-between p-3 rounded-lg border bg-gray-50 border-gray-200"
                    >
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 flex-1">
                        <div className="flex items-center text-sm text-gray-500">
                          <Calendar size={14} className="mr-2 flex-shrink-0" />
                          <span>{eventDate.date}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <Clock size={14} className="mr-2 flex-shrink-0" />
                          <span>{eventDate.time}</span>
                        </div>
                        <div className="flex items-center text-sm text-gray-500">
                          <MapPin size={14} className="mr-2 flex-shrink-0" />
                          <span>{eventDate.location}</span>
                        </div>
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wide text-gray-600 mt-2 sm:mt-0 sm:ml-3">
                        {eventDate.soldOut ? "Sold Out" : "Completed"}
                      </span>
                    </div>
                  ))}
                </CollapsibleContent>
              </Collapsible>
            )}
          </div>
        </div>

        {/* Speakers Section for Webinars */}
        {type === "webinar" && speakers && speakers.length > 0 && (
          <div className="mb-6">
            <h4
              className={`text-sm font-semibold mb-3 ${
                isPast ? "text-gray-600" : "text-gray-900"
              }`}
            >
              Featured Speakers
            </h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {speakers.map((speaker, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center"
                >
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full overflow-hidden mb-2">
                    <Image
                      src={speaker.imageUrl}
                      alt={speaker.name}
                      width={64}
                      height={64}
                      className="h-full w-full bg-white object-contain"
                      sizes="(min-width: 768px) 64px, 48px"
                    />
                  </div>
                  <h5
                    className={`text-xs font-medium leading-tight ${
                      isPast ? "text-gray-600" : "text-gray-900"
                    }`}
                  >
                    {speaker.name}
                  </h5>
                  <p
                    className={`text-xs leading-tight ${
                      isPast ? "text-gray-500" : "text-gray-600"
                    }`}
                  >
                    {speaker.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {relatedLinks && relatedLinks.length > 0 && (
          <div className="mb-2 flex flex-wrap gap-x-4 text-sm">
            {relatedLinks.map((link) => (
              <a key={link.href} href={link.href} className="inline-flex min-h-11 items-center py-1 font-semibold text-primary underline underline-offset-4">{link.label}</a>
            ))}
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
          {!isPast && (
            <>
              {registrationLink.startsWith("tel:") ? (
                <>
                  <Button size="sm" className="flex-1 sm:flex-none" asChild>
                    <a
                      href={registrationLink}
                      onClick={() =>
                        trackEventRegistrationClick(normalizedEventName, "phone")
                      }
                    >
                      <Phone size={16} className="mr-2" />
                      Call or text to register
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 sm:flex-none"
                    asChild
                  >
                    <a
                      href={EVENT_REGISTRATION_MAILTO}
                      onClick={() =>
                        trackEventRegistrationClick(normalizedEventName, "email")
                      }
                    >
                      <Mail size={16} className="mr-2" />
                      Email us to register
                    </a>
                  </Button>
                </>
              ) : requiresAvailabilityConfirmation ? (
                <>
                  <Button size="sm" className="flex-1 sm:flex-none" asChild>
                    <a
                      href={registrationLink}
                      onClick={() =>
                        trackEventRegistrationClick(normalizedEventName, "email")
                      }
                    >
                      <Mail size={16} className="mr-2" />
                      Confirm Availability
                    </a>
                  </Button>
                  {type !== "dinner" && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 sm:flex-none"
                      asChild
                    >
                      <a
                        href={`tel:${PHONE_NUMBER_TEL}`}
                        onClick={() =>
                          trackEventRegistrationClick(
                            normalizedEventName,
                            "phone",
                          )
                        }
                      >
                        <Phone size={16} className="mr-2" />
                        Call PTI
                      </a>
                    </Button>
                  )}
                </>
              ) : isInternalRegistrationLink ? (
                <>
                  <Button size="sm" className="flex-1 sm:flex-none" asChild>
                    <Link
                      href={registrationLink}
                      onClick={() => {
                        trackEventRegistrationClick(
                          normalizedEventName,
                          "form",
                        );
                      }}
                    >
                      {registrationButtonLabel}
                    </Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 sm:flex-none"
                    asChild
                  >
                    <a
                      href={`tel:${PHONE_NUMBER_TEL}`}
                      onClick={() => {
                        trackEventRegistrationClick(
                          normalizedEventName,
                          "phone",
                        );
                      }}
                    >
                      <Phone size={16} className="mr-2" />
                      Call {PHONE_NUMBER}
                    </a>
                  </Button>
                </>
              ) : (
                <>
                  <Button size="sm" className="flex-1 sm:flex-none" asChild>
                    <a
                      href={registrationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        trackEventRegistrationClick(
                          normalizedEventName,
                          "external",
                        )
                      }
                    >
                      Register Now
                    </a>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 sm:flex-none"
                    asChild
                  >
                    <a
                      href={EVENT_REGISTRATION_MAILTO}
                      onClick={() =>
                        trackEventRegistrationClick(normalizedEventName, "email")
                      }
                    >
                      <Mail size={16} className="mr-2" />
                      Email us to register
                    </a>
                  </Button>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};
