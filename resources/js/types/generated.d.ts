declare namespace App {
    namespace Content {
        namespace Calculators {
            export type Domain = 'crypto' | 'finance';
        }
        namespace Guides {
            export type GuideAssociationData = {
                slug: string;
                mode: string;
                anchor: string | null;
            };
            export type GuideFrontmatterData = {
                title: string;
                teaser: string | null;
                category: string;
                publishedAt: string;
                marking: string;
                calculators: App.Content.Guides.GuideAssociationData[];
            };
        }
    }
    namespace Data {
        export type CalculatorEmbedData = {
            anchor: string | null;
            spec: App.Data.CalculatorSpecData;
            resolution: App.Data.CalculatorResolutionData | null;
        };
        export type CalculatorResolutionData = {
            facts: Record<string, App.Data.FactData>;
            seedEnv: Record<string, number>;
            seedVectors: Record<string, (number | null)[]>;
            vectorFacts: Record<string, (App.Data.FactData | null)[]>;
        };
        export type CalculatorSpecData = {
            slug: string;
            name: string;
            summary: string | null;
            key: string;
            category: string | null;
            graph: App.Data.Graph.CalculatorGraphData | null;
            locked: boolean;
            requiredPlan: string | null;
        };
        export type CalculatorSummaryData = {
            slug: string;
            name: string;
            summary: string | null;
            key: string;
            category: string | null;
            locked: boolean;
            requiredPlan: string | null;
        };
        export type CanonicalMdxVersionChoiceData = {
            id: string;
            label: string;
        };
        export type FactData = {
            value: number;
            source: string;
            asOf: string;
            connector: string;
            metric: string;
            symbol: string;
            stale: boolean;
            changePercent24h: number | null;
        };
        export type GuideData = {
            slug: string;
            title: string;
            teaser: string | null;
            artifactUrl: string;
            artifactVersion: string;
            readingMinutes: number;
            category: string | null;
            publishedAt: string | null;
        };
        export type GuideSummaryData = {
            slug: string;
            title: string;
            teaser: string | null;
            category: string | null;
        };
        export type MigrateLegacySavedInputsFailureData = {
            message: string;
            errors: Record<string, string[]>;
        };
        export type MigrateLegacySavedInputsInputData = {
            apply: boolean;
        };
        export type MigrateLegacySavedInputsOutputData = {
            dryRun: boolean;
            sourcePresent: boolean;
            examined: number;
            created: number;
            wouldCreate: number;
            skipped: number;
        };
        export type PlanOfferData = {
            slug: string;
            name: string;
            summary: string;
            price: number;
            currency: string;
            unlocks: string[];
        };
        export type PurchasePlanInputData = {
            plan: string;
        };
        export type PurchasePlanOutputData = {
            plan: string;
            paid: boolean;
            declineCode: string | null;
            teamPlan: string;
        };
        export type ResolveCalculatorInputData = {
            inputs: Record<
                string,
                | number
                | string
                | boolean
                | Array<Record<string, number | string | boolean>>
            >;
        };
        export type SavedInputData = {
            id: string;
            calculator: string;
            name: string;
            inputs: Record<string, number | string>;
            savedAt: string | null;
        };
        export type SavedInputInputData = {
            calculator?: string;
            name?: string;
            inputs?: Record<string, number | string>;
        };
        namespace Filters {
            export type CalculatorFilterData = {
                search?: string | null;
                key?: string | null;
                name?: string | null;
            };
            export type GuideFilterData = {
                search?: string | null;
                title?: string | null;
            };
        }
        namespace Graph {
            export type CalculatorGraphData = {
                nodes: App.Data.Graph.CalculatorNodeData[];
                outputs: string[];
                chart?: App.Data.Graph.ChartSpecData;
                table?: App.Data.Graph.TableSpecData;
            };
            export type CalculatorNodeData = {
                id: string;
                kind: App.Enums.NodeKind;
                label: string;
                over?: string;
                reducer?: App.Enums.Reducer;
                of?: string;
                count?: string | number;
                init?: string;
                step?: string;
                expr?: string;
                deps?: string[];
                control?:
                    | App.Data.Graph.NumberControlData
                    | App.Data.Graph.EnumControlData
                    | App.Data.Graph.CollectionControlData;
                format?: App.Enums.NodeFormat;
                ref?: App.Data.Graph.NodeRefData;
            };
            export type ChartSeriesData = {
                id: string;
                label: string;
            };
            export type ChartSpecData = {
                type: string;
                title?: string;
                overNode?: string;
                valueNode?: string;
                labelField?: string;
                series: App.Data.Graph.ChartSeriesData[];
            };
            export type CollectionControlData = {
                type: 'collection';
                addLabel?: string;
                minRows?: number;
                maxRows?: number;
                fields: App.Data.Graph.CollectionFieldData[];
                default: Record<string, number | string | boolean>[];
            };
            export type CollectionFieldData = {
                id: string;
                type: 'symbol' | 'toggle' | 'number';
                label: string;
                options?: string[];
                default?: string | number | boolean;
                unit?: string;
                step?: number | 'any';
            };
            export type EnumControlData = {
                type: 'enum';
                default: string;
                options: string[];
            };
            export type NodeRefData = {
                connector: string;
                metric: string;
                symbolFrom?: string;
                symbol?: string;
            };
            export type NumberControlData = {
                type: 'number';
                default: number;
                min?: number;
                max?: number;
                step?: number | 'any';
                unit?: string;
            };
            export type TableColumnData = {
                source: 'field' | 'vector';
                id: string;
                label: string;
                format?: App.Enums.NodeFormat;
            };
            export type TableSpecData = {
                over: string;
                columns: App.Data.Graph.TableColumnData[];
            };
        }
        namespace Pages {
            export type CalculatorIndexPageData = {
                calculators: App.Data.CalculatorSummaryData[];
                filters: Record<string, string>;
            };
            export type CalculatorShowPageData = {
                spec: App.Data.CalculatorSpecData;
                resolution?: App.Data.CalculatorResolutionData | null;
                guides: App.Data.GuideSummaryData[];
                primaryGuide: App.Data.GuideSummaryData | null;
            };
            export type CanonicalMdxReviewPageData = {
                entryId: string;
                title: string;
                versions: App.Data.CanonicalMdxVersionChoiceData[];
                releases: Splicewire.Beam.Ux.Data.ReleaseData[];
            };
            export type GuideIndexPageData = {
                guides: App.Data.GuideSummaryData[];
                filters: Record<string, string>;
            };
            export type GuideShowPageData = {
                guide: App.Data.GuideData;
                embeds: App.Data.CalculatorEmbedData[];
                links: App.Data.CalculatorSummaryData[];
            };
        }
    }
    namespace Enums {
        export type AssociationMode = 'embed' | 'link';
        export type CalculatorStatus = 'draft' | 'published';
        export type NodeFormat = 'currency' | 'percent' | 'number';
        export type NodeKind =
            | 'input'
            | 'ref'
            | 'computed'
            | 'output'
            | 'collection'
            | 'each'
            | 'aggregate'
            | 'fold';
        export type Reducer = 'sum' | 'avg' | 'min' | 'max' | 'count';
    }
    namespace SavedInputs {
        export type LegacySavedInputRowData = {
            id: string;
            userId: string;
            calculatorId: string;
            name: string;
            inputs: Record<string | number, any>;
            createdAt: string;
            updatedAt: string;
        };
    }
}
declare namespace Illuminate {
    export type CursorPaginator<TKey, TValue> = {
        data: TKey extends string ? Record<TKey, TValue> : TValue[];
        links: {
            url: string | null;
            label: string;
            active: boolean;
        }[];
        meta: {
            path: string;
            per_page: number;
            next_cursor: string | null;
            next_page_url: string | null;
            prev_cursor: string | null;
            prev_page_url: string | null;
        };
    };
    export type CursorPaginatorInterface<TKey, TValue> =
        Illuminate.CursorPaginator<TKey, TValue>;
    export type LengthAwarePaginator<TKey, TValue> = {
        data: TKey extends string ? Record<TKey, TValue> : TValue[];
        links: {
            url: string | null;
            label: string;
            active: boolean;
        }[];
        meta: {
            total: number;
            current_page: number;
            first_page_url: string;
            from: number | null;
            last_page: number;
            last_page_url: string;
            next_page_url: string | null;
            path: string;
            per_page: number;
            prev_page_url: string | null;
            to: number | null;
        };
    };
    export type LengthAwarePaginatorInterface<TKey, TValue> =
        Illuminate.LengthAwarePaginator<TKey, TValue>;
}
declare namespace Rushing {
    namespace DataNav {
        export type InvocableNavItem = {
            invocable: string;
            input: Record<string, any>;
            kind: string;
            title: string;
            href: string | null;
            match: string | null;
            children: Rushing.DataNav.NavNode[];
            active: boolean;
            activeTrail: boolean;
            icon: string | null;
            routeName: string | null;
            meta: Record<string, any>;
            locked: Rushing.DataNav.NavLocked | null;
            zone: string | null;
        };
        export type NavLink = {
            kind: string;
            title: string;
            href: string | null;
            match: string | null;
            children: Rushing.DataNav.NavNode[];
            active: boolean;
            activeTrail: boolean;
            icon: string | null;
            routeName: string | null;
            meta: Record<string, any>;
            locked: Rushing.DataNav.NavLocked | null;
            zone: string | null;
        };
        export type NavLocked = {
            reason: string;
            upsell: string | null;
        };
        export type NavNode = {
            kind: string;
            title: string;
            href: string | null;
            match: string | null;
            children: Rushing.DataNav.NavNode[];
            active: boolean;
            activeTrail: boolean;
            icon: string | null;
            routeName: string | null;
            meta: Record<string, any>;
            locked: Rushing.DataNav.NavLocked | null;
            zone: string | null;
        };
        export type NavTree = {
            items: Rushing.DataNav.NavNode[];
        };
    }
}
declare namespace Schemastud {
    namespace Frame {
        namespace Data {
            export type FilterOptionData = {
                value: string;
                label: string;
            };
            export type FilterOptionsResponseData = {
                data: Schemastud.Frame.Data.FilterOptionData[];
            };
            export type FilterSchemaResponseData = {
                data: Record<string, any>;
                savedViewsResource: string | null;
                savedViewsCan: Schemastud.Frame.Data.ResourceCapabilitiesData | null;
            };
            export type FilterVariantData = {
                key: string;
                resource: string;
                canonical: boolean;
                sameAsCanonical: boolean;
            };
            export type FilterVariantsData = {
                resource: string;
                variants: Schemastud.Frame.Data.FilterVariantData[];
            };
            export type FilterVariantsResponseData = {
                data: Schemastud.Frame.Data.FilterVariantsData;
            };
            export type OverviewData = {
                headline: Schemastud.Frame.Data.SummaryFigureData | null;
                items: Record<string, any>[];
                period: string | null;
                note: string | null;
            };
            export type ResourceCapabilitiesData = {
                create: boolean;
                update: boolean;
                delete: boolean;
            };
            export type ResourcePageData = {
                data: Record<string, any>[];
                perPage: number;
                total?: number;
                page?: number;
                nextCursor?: string | null;
            };
            export type SummaryFigureData = {
                key: string;
                label: string;
                value: number | string;
                tone: string | null;
                forecast?: boolean | null;
            };
            export type SummaryResponseData = {
                key: string;
                label: string;
                icon: string | null;
                figures: Schemastud.Frame.Data.SummaryFigureData[];
                overview: Schemastud.Frame.Data.OverviewData | null;
            };
        }
    }
}
declare namespace Spatie {
    namespace LaravelData {
        export type CursorPaginatedDataCollection<TKey, TValue> =
            Illuminate.CursorPaginator<TKey, TValue>;
        export type PaginatedDataCollection<TKey, TValue> =
            Illuminate.LengthAwarePaginator<TKey, TValue>;
    }
}
declare namespace Splicewire {
    namespace Beam {
        namespace Accounts {
            namespace Data {
                export type AccessGrantData = {
                    id: string | number;
                    grantableType: string;
                    grantableId: string;
                    ability: string;
                    effect: string;
                };
                export type ApiTokenCreateInputData = {
                    name: string;
                    abilities: string[] | null;
                    expiresInDays?: number | null;
                };
                export type ApiTokenData = {
                    id: string;
                    name: string;
                    provenance: Splicewire.Beam.Accounts.Enums.TokenProvenance;
                    abilities: string[] | null;
                    createdAt: string | null;
                    lastUsedAt: string | null;
                    expiresAt: string | null;
                    archivedAt: string | null;
                    isCurrent: boolean;
                    lastFour: string | null;
                };
                export type ApiTokenExpiryInputData = {
                    expiresInDays?: number | null;
                };
                export type AuthUserData = {
                    id: string;
                    name: string;
                    email: string;
                    accessToken: string | null;
                    roles: string[];
                    permissions: string[];
                    tenants: Splicewire.Beam.Accounts.Data.TenantRefData[];
                    isRoot: boolean;
                    isDemo: boolean | null;
                    tenant: string | null;
                };
                export type CreateInvitationData = {
                    email: string;
                    role: string;
                };
                export type CreateTeamInputData = {
                    name: string;
                };
                export type CreatedTokenData = {
                    id: string;
                    name: string;
                    token: string;
                };
                export type HeldPermissionsData = {
                    permissions: string[];
                };
                export type InvitationAcceptedData = {
                    teamId: string;
                    teamName: string;
                    role: string;
                };
                export type InvitationData = {
                    id: string;
                    email: string;
                    role: string;
                    acceptedAt: string | null;
                    createdAt: string | null;
                    invitedBy: string | null;
                    updatedAt: string | null;
                };
                export type MembershipData = {
                    id: string;
                    name: string | null;
                    email: string;
                    role: string;
                    joinedAt: string | null;
                };
                export type PasswordUpdateInputData = {
                    currentPassword: string;
                    password: string;
                    passwordConfirmation: string;
                };
                export type ProfileDeleteInputData = {
                    password: string;
                };
                export type ProfileUpdateInputData = {
                    name: string;
                    email: string;
                    preferredLocale?: string | null;
                };
                export type RoleOptionData = {
                    value: string;
                    label: string;
                };
                export type RoleOptionsData = {
                    assignable: Splicewire.Beam.Accounts.Data.RoleOptionData[];
                    invitable: Splicewire.Beam.Accounts.Data.RoleOptionData[];
                };
                export type SessionsRevokedData = {
                    revoked: number;
                };
                export type TeamData = {
                    id: string;
                    name: string;
                    ownerEmail: string | null;
                    memberCount: number;
                    personal: boolean;
                    createdAt: string | null;
                };
                export type TenantRefData = {
                    id: string;
                    name: string;
                    domain: string | null;
                    primaryHost: string | null;
                };
                export type TokenData = {
                    id: string;
                    name: string;
                    createdAt: string | null;
                    lastUsedAt: string | null;
                };
                export type UserData = {
                    id: string;
                    name: string | null;
                    email: string;
                    roles: string[];
                    createdAt: string | null;
                    permissions: string[];
                    isRoot: boolean;
                };
                export type ViewRequestData = {
                    id: string;
                    requestableType: string;
                    requestableId: string;
                    status: string;
                    decidedAt: string | null;
                };
                namespace Pages {
                    export type AcceptInvitationPageData = {
                        state: string;
                        teamName: string | null;
                        email: string | null;
                        role: string | null;
                        inviterName: string | null;
                        expiresAt: string | null;
                        viewerEmail: string | null;
                        acceptUrl: string | null;
                        registerUrl: string | null;
                        loginUrl: string | null;
                        logoutUrl: string | null;
                    };
                    export type AuthEntryPageData = {
                        slug: string;
                        entry: Splicewire.Beam.Accounts.Data.Pages.PageEntryData | null;
                        body: Record<string, any>[] | null;
                        canResetPassword?: boolean;
                        canRegister?: boolean;
                        status?: string | null;
                        demoAccounts?: Splicewire.Beam.Accounts.Data.Pages.DemoAccountLinkData[];
                        demoUserSearchUrl?: string;
                        passwordRules?: string;
                    };
                    export type CreateTeamPageData = {
                        action: string;
                        cancelUrl: string | null;
                    };
                    export type DemoAccountLinkData = {
                        key: string;
                        label: string;
                        url: string;
                    };
                    export type ErrorPageData = {
                        status: number;
                        title: string;
                        message: string;
                        realm: string | null;
                    };
                    export type OperatorHomeAreaData = {
                        label: string;
                        href: string;
                    };
                    export type OperatorHomePageData = {
                        staff: Splicewire.Beam.Accounts.Data.Pages.OperatorHomeStaffData;
                        stats: Splicewire.Beam.Accounts.Data.Pages.OperatorHomeStatsData;
                        areas: Splicewire.Beam.Accounts.Data.Pages.OperatorHomeAreaData[];
                    };
                    export type OperatorHomeStaffData = {
                        name: string;
                        email: string;
                    };
                    export type OperatorHomeStatsData = {
                        users: number;
                        teams: number | null;
                        pendingInvitations: number | null;
                    };
                    export type PageEntryArtifactData = {
                        url: string;
                        version: string | null;
                    };
                    export type PageEntryData = {
                        id: string;
                        slug: string;
                        format: string | null;
                        artifact: Splicewire.Beam.Accounts.Data.Pages.PageEntryArtifactData | null;
                    };
                    export type ProfilePageData = {
                        entry: Splicewire.Beam.Accounts.Data.Pages.PageEntryData | null;
                        mustVerifyEmail: boolean;
                        status: string | null;
                        preferredLocale: string | null;
                        supportedLocales: string[];
                    };
                    export type ResetPasswordPageData = {
                        slug: string;
                        entry: Splicewire.Beam.Accounts.Data.Pages.PageEntryData | null;
                        body: Record<string, any>[] | null;
                        email:
                            | string
                            | Record<string | number, any>
                            | object
                            | null;
                        token: string | null;
                        passwordRules: string;
                    };
                    export type SecurityPageData = {
                        canManageTwoFactor: boolean;
                        canManagePasskeys: boolean;
                        passkeys: Splicewire.Beam.Accounts.Data.Pages.SecurityPasskeyData[];
                        passwordRules: string;
                        twoFactorEnabled?: boolean;
                        requiresConfirmation?: boolean;
                    };
                    export type SecurityPasskeyData = {
                        id: number;
                        name: string;
                        authenticator: string | null;
                        createdAtDiff: string;
                        lastUsedAtDiff: string | null;
                    };
                }
            }
            namespace Enums {
                export type TokenProvenance =
                    | 'api'
                    | 'session'
                    | 'dev'
                    | 'broker'
                    | 'service'
                    | 'passkey'
                    | 'federation';
            }
        }
        namespace Analytics {
            namespace Data {
                export type AnalyticsFigureData = {
                    id: string;
                    label: string;
                    value: string | number;
                    tone: string | null;
                    href: string | null;
                };
                export type TrafficPointData = {
                    id: string;
                    label: string;
                    value: number;
                };
                export type TrafficRankData = {
                    id: string;
                    label: string;
                    value: number;
                };
            }
        }
        namespace Brand {
            export type BrandData = {
                readonly name: string;
                readonly logo: string | null;
                readonly titleTemplate: string | null;
                readonly legalEntity: string | null;
                readonly passkeyCopy: string;
                readonly contact: {
                    sales: string | null;
                };
                readonly home: string | null;
                readonly tagline: string | null;
            };
        }
        namespace Collections {
            export type CollectionInputData = {
                fields: Record<string, any>;
            };
            export type PublicRecordData = {
                id: string;
                collection: string;
                schemaRef: string;
                migrationStatus: string;
                fields: Record<string, any>;
                schema: Array<any>;
                relations: Array<any>;
            };
        }
        namespace Data {
            export type BeamData = object;
            export type BeamSchemaData = {
                id: string;
                schemaId: string;
                schemaName: string | null;
                version: number | null;
                fingerprint: string;
                artifact: Array<any>;
                createdAt: string | null;
            };
            export type BeamSchemaInputData = {
                artifact: Record<string, any>;
            };
            export type GitRepoData = {
                id: string;
                rootPath: string;
                branch: string | null;
                headSha: string | null;
                dirtyPaths: string[];
                untrackedPaths: string[];
                checkedAt: string | null;
            };
            export type HookData = {
                id: string;
                endpoint: string;
                events: string[];
                subjectType: string | null;
                subjectId: string | null;
                pausedAt: string | null;
                disabledAt: string | null;
                consecutiveFailures: number;
                lastFailureRequestLogId: string | null;
                verifiedAt: string | null;
                secretPreview: string;
                deliverable: boolean;
                createdAt: string | null;
            };
            export type HookInputData = {
                endpoint: string | null;
                events: string[] | null;
                token?: string | null;
                subjectType?: string | null;
                subjectId?: string | null;
                paused: boolean | null;
            };
            export type MessageReferenceData = {
                version: number;
                key: string;
                parameters: Record<string, string | number | boolean | null>;
                default: string;
                count: number | null;
            };
            export type RecordData = {
                id: string;
                collection: string;
                schemaRef: string;
                migrationStatus: string;
                fields: Record<string, any>;
                schema: Array<any>;
                relations: Array<any>;
            };
            export type ResponseBody = {
                success: boolean;
                statusCode: number;
                message: string | null;
                limit: number | null;
                offset: number | null;
                total: number | null;
                data: any;
                errors: Record<number | string, any>;
                meta: Record<string, any>;
                debug: Record<string, any>;
            };
            export type SuccessResponseData = {
                success: boolean;
                message: string | null;
                limit: number | null;
                offset: number | null;
                total: number | null;
            };
            namespace Config {
                export type ConfigEnvData = {
                    name: string;
                    set: boolean | null;
                    file: string | null;
                    line: number | null;
                };
                export type ConfigKeyData = {
                    pointer: string;
                    value: any;
                    tier: Splicewire.Beam.Enums.ConfigTier;
                    hostShadowsPackage: boolean;
                    layers: Splicewire.Beam.Data.Config.ConfigLayerData[];
                    env: Splicewire.Beam.Data.Config.ConfigEnvData | null;
                    effect: Splicewire.Beam.Enums.ConfigEffect;
                    ceiling: Splicewire.Beam.Enums.ConfigTier;
                    overridable: boolean;
                    secret: boolean;
                    set: boolean;
                    merge: Splicewire.Beam.Enums.ConfigMerge;
                    lock: Splicewire.Beam.Data.Config.ConfigLockData | null;
                };
                export type ConfigLayerData = {
                    tier: Splicewire.Beam.Enums.ConfigTier;
                    value: any;
                    source: string | null;
                    shadowed: boolean;
                    removed: boolean;
                };
                export type ConfigLockData = {
                    pointer: string;
                    reason: string;
                    lockedAt: string | null;
                };
                export type ConfigLockInputData = {
                    root: string;
                    pointer: string;
                    locked: boolean;
                    reason: string | null;
                };
                export type ConfigOverrideData = {
                    pointer: string;
                    op: Splicewire.Beam.Enums.ConfigOverrideOp;
                    value: any;
                    secret: boolean;
                    set: boolean;
                    setAt: string | null;
                    revision: string;
                };
                export type ConfigPinsData = {
                    draft: number | null;
                    published: number | null;
                    draftPending: boolean;
                };
                export type ConfigRestoreInputData = {
                    root: string;
                    version: number;
                };
                export type ConfigSaveDraftInputData = {
                    root: string;
                    pointer: string;
                    op: Splicewire.Beam.Enums.ConfigOverrideOp;
                    value: string | null;
                };
                export type ConfigSectionCountsData = {
                    keys: number;
                    overridable: number;
                    deploy: number;
                    secrets: number;
                    envBound: number;
                };
                export type ConfigSectionData = {
                    id: string;
                    root: string;
                    title: string;
                    description: string;
                    owner: string;
                    files: Splicewire.Beam.Data.Config.ConfigSectionFilesData;
                    schema: Record<string, any>;
                    values: Record<string | number, any>;
                    keys: Splicewire.Beam.Data.Config.ConfigKeyData[];
                    shadowedPackageKeys: string[];
                    counts: Splicewire.Beam.Data.Config.ConfigSectionCountsData;
                    overrides: Splicewire.Beam.Data.Config.ConfigOverrideData[];
                    pins: Splicewire.Beam.Data.Config.ConfigPinsData;
                    notice: string | null;
                    tier: Splicewire.Beam.Enums.ConfigTier;
                };
                export type ConfigSectionFilesData = {
                    package: string | null;
                    host: string | null;
                };
                export type ConfigSectionRefInputData = {
                    root: string;
                };
                export type ConfigVersionData = {
                    id: string;
                    version: number;
                    label: string | null;
                    createdBy: string | null;
                    createdAt: string | null;
                    draft: boolean;
                    published: boolean;
                };
                export type ConfigVersionsData = {
                    root: string;
                    versions: Splicewire.Beam.Data.Config.ConfigVersionData[];
                };
            }
            namespace ResourceRegistry {
                export type ResourceAffordancesData = {
                    list: boolean;
                    show: boolean;
                    create: boolean;
                    edit: boolean;
                    delete: boolean;
                    filter: boolean;
                };
                export type ResourceCapabilitiesData = {
                    streams: boolean;
                    queries: boolean;
                    resolves: boolean;
                    writes: boolean;
                    vocabulary: boolean;
                };
                export type ResourceIntentData = {
                    readOnly: boolean;
                    creatable: boolean;
                    editable: boolean;
                    deletable: boolean;
                    showable: boolean;
                    policy: string | null;
                };
                export type ResourceRegistryEntryData = {
                    id: string;
                    key: string;
                    label: string;
                    section: string | null;
                    realms: string[];
                    framed: boolean;
                    model: string | null;
                    modelName: string | null;
                    backing: string;
                    backingName: string;
                    handler: string | null;
                    capabilities: Splicewire.Beam.Data.ResourceRegistry.ResourceCapabilitiesData;
                    intent: Splicewire.Beam.Data.ResourceRegistry.ResourceIntentData;
                    affordances: Splicewire.Beam.Data.ResourceRegistry.ResourceAffordancesData;
                    posture: string;
                    readGateFindings: string[];
                    disagreements: string[];
                    surfaces: Splicewire.Beam.Data.ResourceRegistry.ResourceSurfaceData[];
                    navSeated: boolean;
                };
                export type ResourceSurfaceData = {
                    realm: string;
                    central: boolean;
                    requiresTenant: boolean;
                    actorScoped: boolean;
                    routeName: string | null;
                    href: string | null;
                    recordRouteName: string | null;
                    recordHref: string | null;
                    recordMounts: string | null;
                    navSeat: boolean;
                };
            }
        }
        namespace Discovery {
            namespace Data {
                export type ResourceDiscoveryData = {
                    resource: string;
                    mount: string;
                    entries: Splicewire.Beam.Discovery.Data.ResourceDiscoveryEntryData[];
                    subSurfaces: string[];
                };
                export type ResourceDiscoveryEntryData = {
                    subSurface: string;
                    methods: string[];
                    uri: string;
                    name: string | null;
                    operation: string | null;
                    operationId: string | null;
                    returns: string | null;
                    returnsMany: boolean;
                    declaresDelivery: boolean;
                    formats: string[];
                    mediaTypes: string[];
                    deliveryHeaders: Record<string, string>;
                    defaultFormat: string | null;
                };
            }
        }
        namespace Docs {
            namespace Data {
                export type DocsPublishingPageData = {
                    publicationsEndpoint: string;
                    docsUrl: string | null;
                };
                export type DocsSearchFallbackData = {
                    label: string;
                    href: string;
                };
                export type DocsSearchInputData = {
                    q: string;
                    root: string;
                };
                export type DocsSearchResultData = {
                    title: string;
                    href: string;
                    trail: Array<any>;
                    excerpt: string | null;
                    kind: string;
                };
                export type DocsSearchResultsData = {
                    results: Splicewire.Beam.Docs.Data.DocsSearchResultData[];
                    fallback: Splicewire.Beam.Docs.Data.DocsSearchFallbackData | null;
                };
                export type PhpApiAttributeData = {
                    name: string;
                    arguments: string[];
                };
                export type PhpApiIndexData = {
                    audience: string;
                    packages: Splicewire.Beam.Docs.Data.PhpApiPackageData[];
                };
                export type PhpApiIndexInputData = object;
                export type PhpApiInheritedData = {
                    kind: string;
                    name: string;
                    from: string;
                    visibility: string | null;
                    abstract?: boolean;
                    original?: string;
                    declaration?: Splicewire.Beam.Docs.Data.PhpApiMemberData;
                };
                export type PhpApiLinkData = {
                    fqn: string;
                    published: boolean;
                };
                export type PhpApiMemberData = {
                    name: string;
                    visibility: string;
                    attributes: Splicewire.Beam.Docs.Data.PhpApiAttributeData[];
                    line: number;
                    doc: string[];
                    tags: Splicewire.Beam.Docs.Data.PhpApiTagData[];
                    static?: boolean;
                    readonly?: boolean;
                    abstract?: boolean;
                    final?: boolean;
                    byRef?: boolean;
                    promoted?: boolean;
                    type?: string | null;
                    value?: string | null;
                    default?: string | null;
                    params?: Splicewire.Beam.Docs.Data.PhpApiParamData[];
                    returnType?: string | null;
                    templates?: Splicewire.Beam.Docs.Data.PhpApiTemplateData[];
                    signature?: string;
                    comment?: string;
                };
                export type PhpApiPackageData = {
                    name: string;
                    version: string | null;
                    published: number;
                    symbols: Splicewire.Beam.Docs.Data.PhpApiSymbolRowData[];
                };
                export type PhpApiParamData = {
                    name: string;
                    type: string | null;
                    default: string | null;
                    byRef: boolean;
                    variadic: boolean;
                    promoted: boolean;
                    attributes: Splicewire.Beam.Docs.Data.PhpApiAttributeData[];
                };
                export type PhpApiSeeData = {
                    target: string;
                    published: boolean;
                };
                export type PhpApiSymbolData = {
                    fqn: string;
                    package: string;
                    kind: string;
                    modifiers: string[];
                    templates: Splicewire.Beam.Docs.Data.PhpApiTemplateData[];
                    extends: Splicewire.Beam.Docs.Data.PhpApiLinkData[];
                    implements: Splicewire.Beam.Docs.Data.PhpApiLinkData[];
                    traits: Splicewire.Beam.Docs.Data.PhpApiLinkData[];
                    backingType: string | null;
                    attributes: Splicewire.Beam.Docs.Data.PhpApiAttributeData[];
                    doc: string[];
                    tags: Splicewire.Beam.Docs.Data.PhpApiTagData[];
                    file: string;
                    line: number;
                    constants: Splicewire.Beam.Docs.Data.PhpApiMemberData[];
                    cases: Splicewire.Beam.Docs.Data.PhpApiMemberData[];
                    properties: Splicewire.Beam.Docs.Data.PhpApiMemberData[];
                    methods: Splicewire.Beam.Docs.Data.PhpApiMemberData[];
                    see: Splicewire.Beam.Docs.Data.PhpApiSeeData[];
                    inherited: Splicewire.Beam.Docs.Data.PhpApiInheritedData[];
                    implementers: string[];
                    comment?: string;
                };
                export type PhpApiSymbolInputData = {
                    fqn: string | null;
                };
                export type PhpApiSymbolRowData = {
                    fqn: string;
                    kind: string;
                    summary: string | null;
                };
                export type PhpApiTagData = {
                    tag: string;
                    type?: string;
                    name?: string;
                    description?: string;
                };
                export type PhpApiTemplateData = {
                    name: string;
                    bound: string | null;
                    default: string | null;
                    variance: string;
                };
                export type RegistryDocUnavailableData = {
                    root: string;
                    available: boolean;
                    describedHere: boolean | null;
                    note: string | null;
                    kind: string | null;
                    reason: string | null;
                    pointer: string | null;
                };
                export type RegistryLinkData = {
                    url: string | null;
                };
                export type RegistryLinkResponseData = {
                    data: Splicewire.Beam.Docs.Data.RegistryLinkData;
                };
                export type RegistryRegistrantData = {
                    key: string;
                    registrant: string;
                };
                export type RegistryRegistrantsData = {
                    root: string;
                    describedHere: boolean | null;
                    owner: string | null;
                    describedBy: string | null;
                    recordsRegistrants: boolean;
                    entries:
                        | Splicewire.Beam.Docs.Data.RegistryRegistrantData[]
                        | null;
                    unattributed: number | null;
                    note: string | null;
                };
            }
            namespace Publishing {
                export type PublicationStatus =
                    'queued' | 'running' | 'succeeded' | 'failed';
                namespace Data {
                    export type PublicationData = {
                        id: string;
                        version: string;
                        status: Splicewire.Beam.Docs.Publishing.PublicationStatus;
                        sha256: string;
                        namespace: string;
                        slug: string;
                        isPrivate: boolean;
                        registryUrl: string | null;
                        error: string | null;
                        createdAt: string | null;
                        startedAt: string | null;
                        finishedAt: string | null;
                        retryOf: string | null;
                    };
                    export type PublicationListData = {
                        data: Splicewire.Beam.Docs.Publishing.Data.PublicationData[];
                    };
                    export type PublicationResponseData = {
                        data: Splicewire.Beam.Docs.Publishing.Data.PublicationData;
                    };
                    export type PublishInputData = {
                        version: string;
                    };
                }
            }
        }
        namespace Enums {
            export type ConfigEffect = 'live' | 'reload' | 'deploy';
            export type ConfigMerge = 'replace' | 'deep' | 'extend';
            export type ConfigOverrideOp = 'set' | 'null' | 'unset';
            export type ConfigTier =
                'package' | 'host' | 'provider' | 'operator' | 'tenant';
        }
        namespace Filters {
            namespace Data {
                export type SavedFilterData = {
                    id: string;
                    name: string;
                    resource: string;
                    queryParameters: Record<string, any>;
                    visibility: string;
                    isDefault: boolean;
                    can: Schemastud.Frame.Data.ResourceCapabilitiesData;
                };
                export type SavedFilterEditData = {
                    name: string;
                    resource?: string;
                    queryParameters: Record<string, any>;
                    visibility?: string;
                    isDefault?: boolean;
                };
                export type SavedFilterInputData = {
                    name: string;
                    resource: string;
                    queryParameters: Record<string, any>;
                    visibility?: string;
                    isDefault?: boolean;
                };
            }
        }
        namespace Taxonomy {
            namespace Data {
                export type SiloData = {
                    id: string;
                    name: string;
                    slug: string | null;
                    parentId: string | null;
                    namePath: string | null;
                    childrenCount: number | null;
                    conceptsCount: number | null;
                    rulesCount: number | null;
                    evidenceCount: number | null;
                };
                export type SiloInputData = {
                    name: string | null;
                    slug: string | null;
                    parentId?: string | null;
                    children: Array<any>[] | null;
                };
                export type TagData = {
                    id: string;
                    name: string;
                    slug: string | null;
                    type: string | null;
                };
            }
        }
        namespace Ux {
            namespace Body {
                export type BodyKind = 'blocks' | 'source' | 'form';
            }
            namespace Components {
                export type ComponentDefinitionData = {
                    name: string | null;
                    props: Splicewire.Beam.Ux.Components.ComponentPropData[];
                };
                export type ComponentPropData = {
                    name: string;
                    type: Splicewire.Beam.Ux.Components.ComponentPropType;
                    required: boolean;
                    default: string | number | boolean | null;
                    choices: string[];
                };
                export type ComponentPropType =
                    'text' | 'number' | 'toggle' | 'choice' | 'link' | 'image';
            }
            namespace Data {
                export type BeamUxEntryBodyData = {
                    slug: string;
                    id: string;
                    type: string;
                    format: string;
                    schema: Record<string, any> | null;
                    body: Record<string, any>;
                    source: string | null;
                    compileError: string | null;
                    profile?: Record<string, any> | null;
                    styleRegistry?: Array<any> | null;
                    pageSettings?: Splicewire.Beam.Ux.Data.EntryPageSettingsData | null;
                    bindings?: Array<any>;
                    pageFields?: Record<string, any> | null;
                    fileLanguages?: string[] | null;
                    intakeForms?: Record<string, Record<string, any>>;
                    mediaLibrary?: boolean;
                    authoredComponents: Splicewire.Beam.Ux.Data.ComponentCanvasData[];
                    redirects?: Array<{
                        path: string;
                        match: string;
                        permanent: boolean;
                        origin: string;
                    }> | null;
                };
                export type BeamUxEntryBodyInputData = {
                    body: Record<string, any>;
                };
                export type BeamUxEntryData = {
                    id: string;
                    type: Splicewire.Beam.Ux.Type.UxType;
                    title: string | null;
                    slug: string;
                    realm: string;
                    parentId: string | null;
                    namespace: string | null;
                    segment: string | null;
                    navOrder: number | null;
                    url: string | null;
                    format: Splicewire.Beam.Ux.Format.UxFormat | null;
                    bodyKind: Splicewire.Beam.Ux.Body.BodyKind | null;
                };
                export type BeamUxEntryFormInputData = {
                    form: Record<string, any>;
                };
                export type BeamUxEntryInputData = {
                    type: string;
                    title: string;
                    slug: string;
                    realm: string;
                    parentId: string | null;
                    segment: string | null;
                    navOrder: number | null;
                    fileLanguage: string | null;
                    componentKind: string | null;
                };
                export type BeamUxEntrySourceInputData = {
                    source: string;
                };
                export type CanvasBodyInputData = {
                    body: Splicewire.Beam.Ux.JsonDoc.JsonNode[];
                };
                export type CanvasRecordChoiceData = {
                    value: string;
                    label: string;
                };
                export type ComponentCanvasData = {
                    id: string;
                    definition: Splicewire.Beam.Ux.Components.ComponentDefinitionData;
                    body: Splicewire.Beam.Ux.JsonDoc.JsonNode[];
                    bindings: Record<
                        string,
                        Splicewire.Beam.Ux.Data.RepeatRecordsData
                    >;
                    headVersion: string | null;
                    publishedVersion: string | null;
                };
                export type DashboardCardRowData = {
                    id: string;
                    context: unknown;
                    label: string;
                    icon: string | null;
                    href: string;
                    navOrder: number | null;
                    resource: string | null;
                    summary: Schemastud.Frame.Data.SummaryResponseData | null;
                    description: string | null;
                    welcome: Splicewire.Beam.Ux.Data.DashboardWelcomeData | null;
                };
                export type DashboardWelcomeActionData = {
                    key: string;
                    label: string;
                    href: string;
                };
                export type DashboardWelcomeData = {
                    state: unknown;
                    heading: string;
                    body: string;
                    actions: Splicewire.Beam.Ux.Data.DashboardWelcomeActionData[];
                    hint: string | null;
                };
                export type EntryBodyClearInputData = {
                    label: string | null;
                };
                export type EntryCanvasBindingsInputData = {
                    body: Splicewire.Beam.Ux.JsonDoc.JsonNode[];
                    recordValue?: string | null;
                };
                export type EntryCanvasBindingsOutputData = {
                    bindings: Record<
                        string,
                        Splicewire.Beam.Ux.Data.RepeatRecordsData
                    >;
                    record: Record<string, unknown> | null;
                    choices: Splicewire.Beam.Ux.Data.CanvasRecordChoiceData[];
                    hasMore: boolean;
                    recordPage: boolean;
                    selectedValue: string | null;
                    pagePublic: boolean | null;
                };
                export type EntryComponentCapabilitiesInputData = object;
                export type EntryComponentCapabilitiesOutputData = {
                    id: string;
                    canEdit: boolean;
                    reachEntries: number | null;
                    reachLimit: number;
                    reachUnavailable: boolean;
                };
                export type EntryComponentCreateInputData = {
                    title: string;
                    body: Splicewire.Beam.Ux.JsonDoc.JsonNode[];
                };
                export type EntryComponentCreateOutputData = {
                    id: string;
                };
                export type EntryComponentDuplicateInputData = object;
                export type EntryComponentDuplicateOutputData = {
                    id: string;
                };
                export type EntryDraftInputData = {
                    body: Record<string, any>;
                    baseVersion: string | null;
                    label: string | null;
                    pageSettings: Splicewire.Beam.Ux.Data.EntryPageSettingsInputData | null;
                };
                export type EntryMakeEditableInputData = {
                    slug: string;
                    body: Record<string, any>;
                };
                export type EntryMakeEditableOutputData = {
                    id: string;
                    compileError: string | null;
                };
                export type EntryPageSettingsData = {
                    title: string;
                    parentId: string | null;
                    segment: string | null;
                    navOrder: number | null;
                    navGroup: string | null;
                    layout: string | null;
                    template: string | null;
                    description: string | null;
                    socialImage: string | null;
                    pageType: string;
                    publishedDate: string | null;
                    fileLanguage: string | null;
                    childFields: string | null;
                    fields: Record<string, string | number | boolean>;
                    unclaimed: Record<string, string>;
                    recordPage?: Splicewire.Beam.Ux.Data.RecordPageData | null;
                };
                export type EntryPageSettingsInputData = {
                    title: string;
                    parentId: string | null;
                    segment: string | null;
                    navOrder: number | null;
                    navGroup: string | null;
                    layout: string | null;
                    template: string | null;
                    description: string | null;
                    socialImage: string | null;
                    pageType: string;
                    publishedDate: string | null;
                    fileLanguage: string | null;
                    childFields: string | null;
                    fields: Record<string, string | number | boolean>;
                    unclaimed: Record<string, string>;
                    recordPage: Splicewire.Beam.Ux.Data.RecordPageInputData | null;
                };
                export type EntryPreviewInputData = {
                    versionId: string;
                };
                export type EntryPublicationData = {
                    id: string;
                    draftPending: boolean;
                    publishedVersion: string | null;
                    publishedReadable: string | null;
                    headVersion: string | null;
                    headReadable: string | null;
                    versions: Splicewire.Beam.Ux.Data.EntryVersionData[];
                    compileError: string | null;
                    diagnostics: string[];
                    release: Splicewire.Beam.Ux.Data.ReleaseData | null;
                };
                export type EntryPublishInputData = {
                    ref: string;
                    label: string | null;
                };
                export type EntrySourceData = {
                    source: string;
                };
                export type EntrySourceReadInputData = {
                    source: string;
                    body: Record<string, any>[];
                };
                export type EntryVersionData = {
                    id: string;
                    version: number;
                    readable: string;
                    label: string | null;
                    createdBy: string | null;
                    createdAt: string | null;
                    isHead: boolean;
                    isPublished: boolean;
                    recordings?: Splicewire.Beam.Ux.Data.ReleaseRecordingData[];
                };
                export type EntryVersionRestoreInputData = {
                    ref: string;
                    label: string | null;
                };
                export type EntryWorkflowAttemptData = {
                    release: Splicewire.Beam.Ux.Data.ReleaseData | null;
                    applied: boolean;
                    blockers: string[];
                    projection: Splicewire.Beam.Workflows.Data.WorkflowProjectionData | null;
                };
                export type FileBatchReconcileInputData = {
                    items: {
                        memberId: string;
                        expectedHeadVersion: string;
                        expectedPublishedVersion: string;
                        expectedFileExists: boolean;
                        expectedFileSha256: string | null;
                        fingerprint: string;
                    }[];
                    confirmed: boolean;
                };
                export type FileBatchReconcileResultData = {
                    count: number;
                    entries: Splicewire.Beam.Ux.Data.FileReconcileResultData[];
                };
                export type FileDraftDiagnosticCode = 'compile-failed';
                export type FileDraftDiagnosticData = {
                    code: Splicewire.Beam.Ux.Data.FileDraftDiagnosticCode;
                    message: string;
                };
                export type FileInspectionData = {
                    memberId: string;
                    entryId: string;
                    state: string;
                    message: string;
                    workingHeadVersion: string | null;
                    publishedVersion: string | null;
                    fileExists: boolean;
                    fileSha256: string | null;
                    fingerprint: string | null;
                    path: string | null;
                    publishedSource: string | null;
                    localSource: string | null;
                    canTake: boolean;
                    canRestore: boolean;
                    sourceTruncated: boolean;
                    format: string | null;
                    canRemirror: boolean;
                    canTakeAll: boolean;
                    takeAllItems: {
                        memberId: string;
                        path: string;
                        expectedHeadVersion: string;
                        expectedPublishedVersion: string;
                        expectedFileExists: boolean;
                        expectedFileSha256: string | null;
                        fingerprint: string;
                    }[];
                };
                export type FileReconcileInputData = {
                    expectedHeadVersion: string;
                    expectedPublishedVersion: string;
                    expectedFileExists: boolean;
                    expectedFileSha256: string | null;
                    fingerprint: string;
                    confirmed: boolean;
                };
                export type FileReconcileResultData = {
                    status: string;
                    message: string;
                    entryId: string;
                    headVersion: string | null;
                    publishedVersion: string | null;
                    diagnostic: Splicewire.Beam.Ux.Data.FileDraftDiagnosticData | null;
                };
                export type MirrorStatusRowData = {
                    id: string;
                    namespace: string | null;
                    slug: string;
                    type: string | null;
                    path: string | null;
                    exists: boolean;
                    lastModifiedAt: string | null;
                    state: string;
                };
                export type PageEntryRefData = {
                    id: string;
                    slug: string;
                    format: string | null;
                    artifact: Record<string, any> | null;
                };
                export type PageEntryRefInputData = {
                    slug: string;
                };
                export type PreviewLinkData = {
                    url: string;
                };
                export type RecordPageData = {
                    collection: string;
                    field: string;
                    titleField: string | null;
                    descriptionField: string | null;
                    socialImageField: string | null;
                };
                export type RecordPageInputData = {
                    collection: string;
                    field: string;
                    titleField: string | null;
                    descriptionField: string | null;
                    socialImageField: string | null;
                };
                export type RedirectData = {
                    id: string;
                    path: string;
                    match: string;
                    targetKind: string;
                    target: string | null;
                    targetEntryId: string | null;
                    targetTitle: string | null;
                    permanent: boolean;
                    origin: string;
                    originRef: string | null;
                    createdBy: string | null;
                };
                export type RedirectInputData = {
                    path: string;
                    targetKind: string;
                    target: string;
                    match: string;
                    permanent: boolean;
                };
                export type RedirectTraceData = {
                    id: string;
                    realm: string;
                    path: string;
                    match: string;
                    targetKind: string;
                    permanent: boolean;
                    origin: string;
                    end: string;
                    to: string | null;
                    steps: string[];
                    hops: number;
                    attention: boolean;
                    pageId: string | null;
                };
                export type RedirectTracesData = {
                    traces: Splicewire.Beam.Ux.Data.RedirectTraceData[];
                };
                export type RedirectTracesInputData = {
                    realm: string | null;
                };
                export type ReleaseChangesData = {
                    pages: Array<any>;
                    reach: Array<any>;
                };
                export type ReleaseCommandData = {
                    action: string;
                    entryId: string | null;
                    ref: string | null;
                    redirectTarget: string | null;
                    dueAt: string | null;
                    timezone: string | null;
                };
                export type ReleaseCreateData = {
                    title: string;
                };
                export type ReleaseData = {
                    id: string;
                    title: string;
                    realm: string;
                    status: string;
                    reviewedBy: string | null;
                    members: Array<any>;
                    workflow: Splicewire.Beam.Workflows.Data.WorkflowProjectionData | null;
                    canSchedule: boolean;
                    reviewRequired: boolean;
                    recording: Splicewire.Beam.Ux.Data.ReleaseRecordingData | null;
                    filesMemberId: string | null;
                    filesHref: string | null;
                    previewLinksEnabled: boolean;
                    previewLink: string | null;
                    previewHref: string | null;
                    canManagePreviewLinks: boolean;
                    redirects: Array<{
                        id: string | null;
                        path: string;
                        match: string;
                        to: string | null;
                        origin: string;
                    }>;
                };
                export type ReleaseFilesData = {
                    id: string;
                    release: string;
                    releaseId: string;
                    entry: string;
                    entryId: string;
                    versionId: string | null;
                    members: string;
                    recordingStatus: string;
                    sha: string | null;
                    noChange: boolean;
                    canRetry: boolean;
                    message: string | null;
                };
                export type ReleaseReadinessData = {
                    ready: boolean;
                    blockers: Array<any>;
                    notes: Array<any>;
                };
                export type ReleaseRecordInputData = {
                    releaseId: string;
                };
                export type ReleaseRecordingData = {
                    releaseId: string;
                    status: string;
                    sha: string | null;
                    noChange: boolean;
                    canRetry: boolean;
                    message: string | null;
                };
                export type RepeatRecordsData = {
                    records: Record<string, unknown>[];
                    hasMore: boolean;
                    page: number;
                };
                export type SiteHealthRowData = {
                    id: string;
                    namespace: string | null;
                    slug: string;
                    type: string | null;
                    indexed: boolean;
                    state: string;
                    routable: boolean;
                    published: boolean;
                    entitled: boolean;
                    url: string | null;
                    path: string | null;
                    exists: boolean;
                    lastModifiedAt: string | null;
                };
                export type SiteMapFileData = {
                    state: string;
                    path: string | null;
                    exists: boolean;
                    lastModifiedAt: string | null;
                    repairMemberId: string | null;
                    repairReleaseId: string | null;
                    repairBlocked: string | null;
                };
                export type SiteMapInboundData = {
                    id: string;
                    path: string;
                    match: string;
                    end: string;
                    hops: number;
                    attention: boolean;
                    permanent: boolean;
                    origin: string;
                };
                export type SiteMapRedirectsData = {
                    count: number;
                    maxHops: number;
                    attention: string | null;
                    inbound: Splicewire.Beam.Ux.Data.SiteMapInboundData[];
                };
                export type SiteMapRowData = {
                    id: string;
                    title: string | null;
                    slug: string;
                    parentId: string | null;
                    segment: string | null;
                    navOrder: number | null;
                    url: string | null;
                    publishedReadable: string | null;
                    headReadable: string | null;
                    draftPending: boolean;
                    search: Splicewire.Beam.Ux.Data.SiteMapSearchData;
                    file: Splicewire.Beam.Ux.Data.SiteMapFileData | null;
                    redirects: Splicewire.Beam.Ux.Data.SiteMapRedirectsData;
                };
                export type SiteMapSearchData = {
                    listed: boolean;
                    reason: string;
                    urlCount: number;
                };
                export type SitemapHealthRowData = {
                    id: string;
                    namespace: string | null;
                    slug: string;
                    type: string | null;
                    routable: boolean;
                    published: boolean;
                    entitled: boolean;
                    indexed: boolean;
                    url: string | null;
                };
            }
            namespace Format {
                export type UxFormat = 'tsx' | 'mdx' | 'css';
            }
            namespace JsonDoc {
                export type JsonNode = {
                    kind: string;
                };
            }
            namespace Type {
                export type UxType =
                    'layout' | 'template' | 'page' | 'component' | 'theme';
            }
        }
        namespace Webhooks {
            namespace Data {
                export type CreatedHookData = {
                    hook: Splicewire.Beam.Data.HookData;
                    secret: string;
                    pinged: boolean;
                };
                export type EventCatalogData = {
                    resource: string | null;
                    events: Splicewire.Beam.Webhooks.Data.EventTypeDescriptorData[];
                };
                export type EventTypeDescriptorData = {
                    name: string;
                    resource: string;
                    verbPhrase: string;
                    subject: string | null;
                    description: string;
                };
            }
        }
        namespace Workflows {
            namespace Data {
                export type WorkflowProjectionData = {
                    type: string;
                    places: string[];
                    transitions: Splicewire.Beam.Workflows.Data.WorkflowTransitionData[];
                    current: string;
                    available: string[];
                };
                export type WorkflowTransitionData = {
                    name: string;
                    from: string[];
                    to: string[];
                    guard: string | null;
                    effects: string[];
                    metadata: Record<string, any> | null;
                    reason: string | null;
                };
                export type WorkflowTransitionRequestData = {
                    transition: string;
                };
            }
        }
    }
}
